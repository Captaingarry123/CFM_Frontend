/**
 * Live Inbox: what is waiting on the person signed in, and what they raised that
 * is still open.
 * One screen for every portal, ship and office.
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
import { DataTable } from '../../ui';
import { SIGNED_OUT_EVENT, resumeSession } from '../../services/v2/apiV2Client';
import { getMe } from '../../services/v2/clientAdminApi';
import { signOut } from '../../services/v2/session';
import { Button, Field, ScreenHeader, TextInput } from '../client-admin/parts';
import SignInScreen from '../client-admin/SignInScreen';
import RecordView from '../forms/RecordView';
import WorkflowRecordView from './WorkflowRecordView';
import useLiveInbox from './useLiveInbox';
import { dueText, filterRows, inboxRows } from './inboxRules';

const text = (key) => ({ render: (r) => r[key] || '—', exportValue: (r) => r[key] });
const due = { key: 'due', label: 'Due', width: '130px', render: dueText, exportValue: dueText };
const shared = [
  {
    key: 'reference',
    label: 'Reference',
    width: '160px',
    // A real button, so a row can be opened from the keyboard. The click reaches the row.
    render: (r) => <button type="button" className="!p-0 text-left !text-dx-brand hover:underline">{r.reference || 'Open'}</button>,
    exportValue: (r) => r.reference,
  },
  { key: 'subject', label: 'Subject', ...text('subject') },
  { key: 'type', label: 'Type', ...text('type') },
  { key: 'vessel', label: 'Vessel', ...text('vessel') },
];
const COLUMNS = {
  waiting: [...shared, { key: 'from', label: 'From', ...text('from') }, { key: 'step', label: 'Your step', ...text('step') }, due],
  raised: [...shared, { key: 'with', label: 'With', ...text('with') }, { key: 'step', label: 'Step', ...text('step') }, due],
};
const EMPTY = { waiting: 'Nothing is waiting on you', raised: 'Nothing you raised is still open' };

function Inbox({ user, showSignOut, onSignOut }) {
  const { inbox, error, updatedAt, refresh } = useLiveInbox();
  const [tab, setTab] = useState('waiting');
  const [search, setSearch] = useState('');
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [opened, setOpened] = useState(null);
  const [roleName, setRoleName] = useState('');

  useEffect(() => {
    let cancelled = false;
    getMe().then((me) => !cancelled && setRoleName(me.roleName || '')).catch(() => {}); // the name alone is enough
    return () => {
      cancelled = true;
    };
  }, []);

  const rows = useMemo(() => inboxRows(inbox), [inbox]);

  if (opened) {
    const close = () => { setOpened(null); refresh(); };
    return opened.kind === 'form'
      ? <RecordView recordId={opened.id} onClose={close} onChanged={refresh} />
      : <WorkflowRecordView recordId={opened.id} onClose={close} onChanged={refresh} />;
  }

  const tabs = [
    { id: 'waiting', label: 'Waiting on me' },
    { id: 'raised', label: 'Raised by me' },
  ];
  const shown = filterRows(rows[tab], { search, overdueOnly });
  const filtered = Boolean(search.trim()) || overdueOnly;
  const signedInAs = [user?.fullName, roleName].filter(Boolean).join(', ');

  return (
    <section className="!space-y-3 !p-4 !text-dx-text">
      <ScreenHeader title="Live Inbox" subtitle={signedInAs ? `Signed in as ${signedInAs}` : undefined}>
        <span className="!text-xs !text-dx-muted">{updatedAt ? `Updated ${updatedAt.toLocaleTimeString()}` : ''}</span>
        <Button kind="secondary" onClick={refresh}>Refresh</Button>
        {showSignOut ? <Button kind="secondary" onClick={onSignOut}>Sign out of inbox</Button> : null}
      </ScreenHeader>

      <nav aria-label="Inbox lists" className="flex flex-wrap gap-1 border-b border-dx-border !text-xs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`-mb-px border-b-2 !px-3 !py-2 ${tab === t.id ? 'border-dx-brand font-semibold !text-dx-text' : 'border-transparent !text-dx-muted hover:!text-dx-text'}`}
          >
            {t.label}{inbox ? ` (${rows[t.id].length})` : ''}
          </button>
        ))}
      </nav>

      <div className="flex flex-wrap items-end gap-3">
        <div className="w-64">
          <Field label="Search"><TextInput value={search} onChange={setSearch} placeholder="Reference, subject, vessel or person" /></Field>
        </div>
        <label className="flex h-8 items-center gap-2 !text-xs !text-dx-text">
          <input type="checkbox" checked={overdueOnly} onChange={(e) => setOverdueOnly(e.target.checked)} />
          Overdue only
        </label>
      </div>

      {error ? <p role="alert" className="!text-xs !text-dx-danger">{inbox ? `This list may be out of date. ${error}` : error}</p> : null}
      {inbox || !error ? (
        <DataTable
          columns={COLUMNS[tab]}
          rows={shown}
          rowKey={(r) => r.key}
          loading={!inbox}
          onRowClick={setOpened}
          emptyMessage={filtered ? 'Nothing matches these filters' : EMPTY[tab]}
          report={{ title: `Live Inbox: ${tabs.find((t) => t.id === tab).label}`, subtitle: signedInAs }}
        />
      ) : null}
    </section>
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
