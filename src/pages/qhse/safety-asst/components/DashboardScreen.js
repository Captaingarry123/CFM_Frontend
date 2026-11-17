import React from 'react';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';
import { RL } from '../shared/constants/data';
import { ActivityTable } from './SchedRoot';

const dueLabel = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return value || '—';
  return new Date(value + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export function DashboardScreen({ onNavigate }) {
  useSafetyAssistantDataStore((state) => state.revision);
  const records = DataService.listRecords();
  const waiting = records.filter((record) => record.status !== 'Draft' && DataService.isOpen(record) && DataService.roleAt(record) === 'SA');
  const bulletins = waiting.filter((record) => record.wf === 'WF-BUL');
  const chase = bulletins.find((record) => DataService.bulletinSummary(record).missing.length > 0);
  const chaseSummary = chase && DataService.bulletinSummary(chase);
  const drills = waiting.filter((record) => record.wf === 'WF-DRILL' && record.idx === 6);
  const filing = waiting.filter((record) => ['f-ppe-reg', 'f-reg-update', 'f-mtg-file', 'f-tbt-reg'].includes(DataService.formForRecord(record)));
  const certificates = DataService.getCerts().filter((certificate) => certificate.status && !['Valid', 'Unknown'].includes(certificate.status));
  const expired = certificates.filter((certificate) => certificate.status === 'Expired');
  const chaseCount = bulletins.reduce((count, record) => count + DataService.bulletinSummary(record).missing.length, 0);
  const cards = [
    ['Acknowledgements to chase', chaseCount, chase?.id || 'No outstanding acknowledgements', 'text-gold'],
    ['Drill register updates', drills.length, 'Evaluated, not filed'],
    ['Certificates ≤ 30 days', certificates.length, expired.length ? `${expired.length} already expired` : 'Expiring or service required', 'text-danger'],
    ['Vessel reports to file', filing.length, 'Filing steps in Live Inbox'],
  ];
  const today = [];
  if (chase) {
    const task = records.find((record) => record.wf === 'WF-TSK' && record.data?.rel === chase.id && record.data?.assignee_role === 'SA' && DataService.isOpen(record));
    today.push({ id: chase.id, screen: 'acks', icon: 'fa-envelope', color: 'var(--gold)',
      title: `Chase ${chase.id} — ${chaseSummary.missing.length} vessel${chaseSummary.missing.length === 1 ? '' : 's'}${task ? ` (${task.id})` : ''}`,
      note: task ? `Assigned by ${RL[task.by] || task.by} · ${task.idx >= 2 ? 'Acknowledged' : 'Assigned'} · due ${dueLabel(task.data.due)}` : `Chase at day 5 · Safety Manager at day 10 · DPA at day 14` });
  }
  drills.forEach((record) => today.push({ id: record.id, screen: 'dreg', icon: 'fa-book', color: '#1a8fe3', title: `File ${record.id} in drill register`, note: record.data?.shore_rating ? `Rated ${record.data.shore_rating} in Fleet Safety Officer evaluation` : 'Fleet Safety Officer evaluation complete' }));
  expired.forEach((certificate) => today.push({ id: certificate.id, screen: 'certs', icon: 'fa-certificate', color: 'var(--danger)', title: `${/Galley/i.test(certificate.item || '') && /extinguisher/i.test(certificate.cert) ? 'Galley extinguisher service' : certificate.cert} — ${certificate.vessel} expired`, note: 'Enter new certificate when service report arrives' }));

  return <div id="s-dash" className="animate-[fadeIn_0.15s_ease-in-out]">
    <div className="mb-[18px]"><h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Safety Assistant Dashboard</h2><p className="mt-0.5 text-[11.5px] text-text2">Registers, acknowledgements, certificates and filing of vessel reports for the Safety Division</p></div>
    <div className="sa-dashboard-ai" role="note" aria-label="DexCentral AI">
      <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.5px] text-brand-light"><i className="fa-solid fa-robot mr-1" aria-hidden="true" /> DexCentral AI</div>
      {chase ? <><strong>{chase.id}</strong> is at day {chase.data?.day || 5} — {chaseSummary.missing.join(' and ')} have not acknowledged. Send reminders today; at day 10 it escalates to the Safety Manager. </> : <>{waiting.length} item{waiting.length === 1 ? '' : 's'} waiting in Live Inbox. </>}
      {certificates.length ? `${certificates.length} certificate${certificates.length === 1 ? '' : 's'} expire within 30 days.` : 'No certificate alerts.'}
    </div>
    <div className="mb-[18px] flex flex-wrap gap-3.5">{cards.map(([label, value, note, color]) => <section aria-label={label} key={label} className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 py-4 pl-[22px] before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r before:bg-brand">
      <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">{label}</div><div className={`my-1 text-[26px] font-extrabold leading-[1.15] ${color || 'text-text-strong'}`}>{value}</div><div className="text-[10.5px] text-text2">{note}</div>
    </section>)}</div>
    <div className="grid min-w-0 grid-cols-1 gap-3.5 xl:grid-cols-2">
      <section aria-label="Today" className="min-w-0 rounded-[11px] border border-border bg-card p-[18px]">
        <div className="mb-3.5 flex items-center justify-between gap-2"><h3 className="text-[13px] font-bold text-text-strong">Today</h3><button type="button" className="sa-inbox-button" onClick={() => onNavigate('inbox')}>Live Inbox</button></div>
        {today.length ? today.map((item) => <button key={item.id} type="button" className="sa-dashboard-today" onClick={() => onNavigate(item.screen)}>
          <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border text-[13px]" style={{ borderColor: item.color, color: item.color }}><i className={`fa-solid ${item.icon}`} aria-hidden="true" /></span>
          <span className="min-w-0"><span className="block text-xs font-semibold text-text">{item.title}</span><span className="mt-0.5 block text-[10.5px] text-text2">{item.note}</span></span>
        </button>) : <p className="p-4 text-center text-xs text-text2">No actions requiring attention today</p>}
      </section>
      <section aria-label="Vessel reports filing guidance" className="min-w-0 rounded-[11px] border border-border bg-card p-[18px]">
        <div className="mb-3.5 flex items-center justify-between gap-2"><h3 className="text-[13px] font-bold text-text-strong">Vessel reports to file</h3><button type="button" className="sa-inbox-button" onClick={() => onNavigate('inbox')}>Live Inbox</button></div>
        <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-text"><i className="fa-solid fa-ship mt-0.5 text-brand-light" aria-hidden="true" /><div>Vessels submit their own reports from the rank portals (Master, officers, engineers, crew). After the Fleet Safety Officer reviews them, the filing step comes to you in the Live Inbox — PPE register, drill register, meeting minutes, training records. <strong>The office does not enter vessel reports.</strong></div></div>
        <ActivityTable items={[
          { step: 'Update PPE register — stock & re-order', source: 'PPE issue recorded by the 3rd Officer / Master' },
          { step: 'Update drill register & next due date', source: 'Drill report evaluated by the Fleet Safety Officer' },
          { step: 'File minutes & track actions', source: 'Safety meeting minutes reviewed by the Fleet Safety Officer' },
          { step: 'Update crew training records', source: 'Toolbox talk / training report reviewed' },
        ]} headers={['Step', 'Comes from']} emptyColSpan={2} renderRow={(row) => <tr key={row.step}><td>{row.step}</td><td>{row.source}</td></tr>} />
      </section>
    </div>
  </div>;
}
