/**
 * List, form and record of one management workflow. Spending requests and off-hire
 * differ only in their columns, their form and the words, which they pass in.
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Button, Card, Figures, RecordTable, Screen } from '../../components/risk/parts';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listRecords, raiseRecord } from '../../services/v2/managementApi';
import WorkflowRecordView from '../inbox/WorkflowRecordView';
import NewLoginGate from '../shared/NewLoginGate';
import { SendPanel, Tabs } from './fields';

/**
 * `Form` draws the fields: ({ values, set }). `figures(rows)` are the tiles on top.
 * `questionIn(error)` turns a refusal that only needs one more answer into form values.
 */
function Records({ title, subtitle, workflow, tabs, columns, newLabel, start, Form, problems, body, figures, mayRaise, empty, questionIn }) {
  const [tab, setTab] = useState(tabs[0].id);
  const [list, setList] = useState(null);
  const [error, setError] = useState('');
  const [values, setValues] = useState(null);
  const [openedId, setOpenedId] = useState(null);
  const [asked, setAsked] = useState(0);
  const reload = useCallback(() => setAsked((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false;
    listRecords(workflow, tab)
      .then((r) => { if (!cancelled) { setList({ tab, ...r }); setError(''); } })
      .catch((e) => !cancelled && setError(v2ErrorMessage(e, 'Could not load the list')));
    return () => {
      cancelled = true;
    };
  }, [workflow, tab, asked]);

  if (openedId) {
    return <WorkflowRecordView recordId={openedId} backLabel="Back to list" onClose={() => { setOpenedId(null); reload(); }} onChanged={reload} />;
  }

  const rows = list?.tab === tab ? list.items : null;
  const send = async () => {
    let record;
    try {
      record = await raiseRecord(body(values));
    } catch (e) {
      const question = questionIn?.(e);
      if (!question) throw e;
      setValues((cur) => ({ ...cur, ...question }));
      return;
    }
    toast.success(`${record.ref} sent`);
    setValues(null);
    setTab(tabs[0].id);
    reload();
  };

  return (
    <Screen
      title={title}
      subtitle={subtitle}
      actions={
        <>
          <Button icon="fa-rotate" onClick={reload}>Refresh</Button>
          {mayRaise ? <Button primary icon="fa-plus" onClick={() => setValues(start)}>{newLabel}</Button> : null}
        </>
      }
    >
      {values ? (
        <SendPanel title={newLabel} problems={problems(values)} onSend={send} onClose={() => setValues(null)}>
          <Form values={values} set={(key) => (value) => setValues((cur) => ({ ...cur, [key]: value }))} />
        </SendPanel>
      ) : null}
      {error ? <p role="alert" className="!text-xs">{error}</p> : null}
      {rows ? <Figures columns={4} items={figures(rows)} /> : null}
      <Card>
        <div className="!space-y-3">
          <Tabs label={`${title} lists`} tabs={tabs} value={tab} onChange={setTab} />
          {rows && list.total > rows.length ? <p className="!text-xs">Showing the latest {rows.length} of {list.total}.</p> : null}
          {rows || !error ? (
            <RecordTable
              title={`${title}: ${tabs.find((t) => t.id === tab).label}`}
              columns={columns}
              rows={rows || []}
              loading={!rows}
              searchable
              onRowClick={(r) => setOpenedId(r.id)}
              emptyMessage={empty}
            />
          ) : null}
        </div>
      </Card>
    </Screen>
  );
}

export default function RecordsScreen({ raisers, intro, showSignOut, ...config }) {
  return (
    <NewLoginGate title={config.title} intro={intro} showSignOut={showSignOut}>
      {(user) => <Records {...config} mayRaise={raisers.includes(user.roleKey)} />}
    </NewLoginGate>
  );
}
