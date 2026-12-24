/**
 * Live Inbox: what is waiting on the person signed in, what they are
 * involved in that is now with somebody else, and what is finished.
 * One screen for every portal, ship and office.
 *
 * WHY this layout: it is the one of the QHSE portals, which Ganesh chose as the
 * model for all: figures on top, then one card per list with the same columns.
 *
 * WHY one shared screen: portals used to have their own inbox with their own
 * sample records, or none. This one shows the real records of the new backend,
 * which decides by role and person what belongs in it, so a portal only has to
 * put it on a menu.
 *
 * WHY it has its own sign-in: most portals still sign in to the old backend.
 * Until they have moved, the inbox asks once for the new login, and shows whose
 * inbox it is, because computers on board are shared. A portal that already uses
 * the new login passes `showSignOut={false}`: its own Sign out does the same.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { SIGNED_OUT_EVENT, resumeSession } from '../../services/v2/apiV2Client';
import { getMe } from '../../services/v2/clientAdminApi';
import { signOut } from '../../services/v2/session';
import { Badge, Button, Card, Figures, LinkButton, Note, RecordTable, Screen } from '../../components/risk/parts';
import SignInScreen from '../client-admin/SignInScreen';
import RecordView from '../forms/RecordView';
import WorkflowRecordView from './WorkflowRecordView';
import useLiveInbox from './useLiveInbox';
import { dayText, dueText, inboxRows } from './inboxRules';

// These departments are given the records of the whole company (see inboxRows).
const READS_ALL = ['RSK', 'ADM'];

const text = (key, label) => ({ key, label, render: (r) => r[key] || '—', exportValue: (r) => r[key] || '—' });
const badge = (key, label, read, tone) => ({
  key,
  label,
  render: (r) => (read(r) === '—' ? '—' : <Badge tone={tone}>{read(r)}</Badge>),
  exportValue: read,
});
/** A main line with a small line below it. */
const twoLines = (key, label, read) => ({
  key,
  label,
  render: (r) => {
    const [main, below] = read(r);
    return <>{main || '—'}{below ? <div className="!text-[11px] !text-dx-muted">{below}</div> : null}</>;
  },
  exportValue: (r) => read(r).filter(Boolean).join(', ') || '—',
});

// The buttons need no handler of their own: the click reaches the row, which opens the
// record. They are real buttons so that a row can be opened from the keyboard.
const button = (label, primary) => ({
  key: 'open',
  label: 'Action',
  export: false,
  render: (r) => <Button small primary={primary} aria-label={`${label} ${r.reference || r.subject}`}>{label}</Button>,
});
const about = [
  { key: 'reference', label: 'Ref', render: (r) => <LinkButton>{r.reference || 'Open'}</LinkButton>, exportValue: (r) => r.reference },
  text('subject', 'Record'),
  text('vessel', 'Vessel'),
  text('type', 'Workflow'),
];
const step = (label) => badge('step', label, (r) => r.step || '—', 'brand');
const due = badge('due', 'Due', dueText);

const WAITING = [...about, step('My step'), twoLines('from', 'From', (r) => [r.from, r.raisedAt && dayText(r.raisedAt)]), due, button('Act', true)];
const IN_PROGRESS = [...about, step('Now'), text('with', 'Now with'), due, button('View')];
const COMPLETED = [...about, badge('outcome', 'Outcome', (r) => r.outcome || '—'), { key: 'updated', label: 'Last action', render: (r) => dayText(r.updatedAt) }, button('View')];

function Inbox({ user, showSignOut, onSignOut }) {
  const { inbox, open, closed, openForms, closedForms, error, updatedAt, refresh } = useLiveInbox();
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [opened, setOpened] = useState(null);
  const [me, setMe] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getMe().then((m) => !cancelled && setMe(m)).catch(() => {}); // the name alone is enough
    return () => {
      cancelled = true;
    };
  }, []);

  const raisedOnly = !me || READS_ALL.includes(me.departmentCode);
  const { waiting, inProgress, completed } = useMemo(
    () => inboxRows({ inbox, open, closed, openForms, closedForms }, { userId: user.id, raisedOnly }),
    [inbox, open, closed, openForms, closedForms, user.id, raisedOnly]
  );

  if (opened) {
    const close = () => { setOpened(null); refresh(); };
    return opened.kind === 'form'
      ? <RecordView recordId={opened.id} onClose={close} onChanged={refresh} />
      : <WorkflowRecordView recordId={opened.id} onClose={close} onChanged={refresh} />;
  }

  const overdue = waiting.filter((r) => r.overdue);
  const table = { rowKey: (r) => r.key, onRowClick: setOpened, searchable: true };
  const signedInAs = [user.fullName, me?.roleName].filter(Boolean).join(', ');

  return (
    <Screen
      title="Live Inbox"
      subtitle={signedInAs ? `Signed in as ${signedInAs}` : undefined}
      actions={
        <>
          {updatedAt ? <Note>Updated {updatedAt.toLocaleTimeString()}</Note> : null}
          <Button icon="fa-rotate" onClick={refresh}>Refresh</Button>
          {showSignOut ? <Button onClick={onSignOut}>Sign out of inbox</Button> : null}
        </>
      }
    >
      {error ? <p role="alert" className="!text-xs">{inbox ? `This list may be out of date. ${error}` : error}</p> : null}
      {inbox || !error ? (
        <>
          <Figures
            columns={4}
            items={[
              { label: 'Waiting on me', value: inbox ? waiting.length : '—', detail: me?.roleName, tone: 'brand' },
              { label: 'Overdue', value: inbox ? overdue.length : '—', detail: 'Of those waiting on me' },
              { label: 'In progress', value: inbox ? inProgress.length : '—', detail: 'With other people' },
              { label: 'Completed', value: closed ? completed.length : '—', detail: 'Latest records' },
            ]}
          />
          <Card
            title="Waiting on me"
            icon="fa-inbox"
            actions={
              <label className="flex items-center gap-2 !text-xs">
                <input type="checkbox" checked={overdueOnly} onChange={(e) => setOverdueOnly(e.target.checked)} />
                Overdue only
              </label>
            }
          >
            <RecordTable
              title="Waiting on me"
              columns={WAITING}
              rows={overdueOnly ? overdue : waiting}
              loading={!inbox}
              emptyMessage={overdueOnly ? 'Nothing is overdue' : 'Nothing is waiting on you'}
              {...table}
            />
          </Card>
          <Card title={`In progress with other people (${inProgress.length})`} icon="fa-paper-plane">
            <RecordTable
              title="In progress"
              columns={IN_PROGRESS}
              rows={inProgress}
              loading={!inbox}
              emptyMessage="Nothing you are involved in is with other people"
              {...table}
            />
          </Card>
          <Card title={`Completed, I took part (${completed.length})`} icon="fa-box-archive">
            <RecordTable title="Completed" columns={COMPLETED} rows={completed} emptyMessage={closed ? 'None yet' : 'Not loaded'} {...table} />
          </Card>
        </>
      ) : null}
    </Screen>
  );
}

// Some portals with a dark theme (Safety Manager, Crew Superintendent) force the colour of
// every heading, paragraph and table cell on the page. Repeating `&` makes these rules
// stronger than theirs, so the inbox and the records opened in it stay readable on white.
const KEEP_LIGHT = [
  '[&&&_:is(h2,h3,h4,td,strong,label)]:!text-dx-text',
  '[&&&_:is(p,th)]:!text-dx-muted',
  '[&&&_[role=alert]]:!text-dx-danger',
  '[&&&_th]:!bg-dx-surface-2',
  '[&&&_td]:!bg-dx-surface', // on the cells: Safety Manager's row hover cannot be outranked
  '[&&&_tr:hover_td]:!bg-dx-surface-2',
].join(' ');

export default function LiveInboxScreen({ showSignOut = true }) {
  const [user, setUser] = useState(resumeSession);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const ended = () => {
      setUser(null);
      setNotice('Your session has ended. Sign in again to see your inbox.');
    };
    window.addEventListener(SIGNED_OUT_EVENT, ended);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, ended);
  }, []);

  const leave = useCallback(async () => {
    await signOut();
    setNotice('');
    setUser(null);
  }, []);

  // White of its own, because some older portals open in a dark theme.
  return (
    <div className={`rounded-[var(--dx-radius)] bg-dx-surface ${KEEP_LIGHT}`}>
      {user ? (
        <Inbox key={user.id} user={user} showSignOut={showSignOut} onSignOut={leave} />
      ) : (
        <SignInScreen
          embedded
          title="Live Inbox"
          intro="Sign in with your new DexCentral login to see what is waiting on you."
          notice={notice}
          onSignedIn={setUser}
        />
      )}
    </div>
  );
}
