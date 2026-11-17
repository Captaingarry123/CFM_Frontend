import React from 'react';
import { RL } from '../shared/constants/data';
import { DataService, useSafetyAssistantDataStore } from '../shared/services/DataService';
import { ActivityTable } from './SchedRoot';

export function BulletinAcknowledgementsScreen({ onOpenForm, onShowTrail }) {
  useSafetyAssistantDataStore((state) => state.revision);
  const bulletins = DataService.listRecords({ wf: 'WF-BUL' }).filter((record) => record.status !== 'Draft');
  return (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-acks">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Bulletin Acknowledgements</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Chase at day 5 · Safety Manager at day 10 · DPA at day 14</div>
                </div>
              </div>
              <ActivityTable
                tableId="tbl-ack"
                items={bulletins}
                pageSize={8}
                emptyLabel="No records"
                emptyColSpan={7}
                headers={['Bulletin', 'Title', 'Issued', 'Acknowledged', 'Missing', 'Day', 'Action']}
                renderRow={(r) => {
                  const summary = DataService.bulletinSummary(r);
                  const missing = summary.missing.join(', ') || '—';
                  const ack = summary.acknowledged;
                  const day = r.data?.day;
                  const open = DataService.isOpen(r);
                  return (
                    <tr key={r.id}>
                      <td><strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>{r.id}</strong></td>
                      <td>{r.data?.title || r.title}</td>
                      <td>{summary.issued || '—'}</td>
                      <td>{summary.vessels.length ? `${ack.length} / ${summary.vessels.length}` : '—'}</td>
                      <td>{missing}</td>
                      <td>{day ? <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Day {day}</span> : '—'}</td>
                      <td>
                        {open && DataService.roleAt(r) === 'SA' ? (
                          <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-ack-chase', r.id)}>Chase</button>
                        ) : !open ? (
                          <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">Closed</span>
                        ) : (
                          <span className="mr-2 text-[10.5px] text-text2">Waiting on {RL[DataService.roleAt(r)] || DataService.roleAt(r) || 'workflow'}</span>
                        )}
                        <button type="button" className="ml-2 inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 transition-all hover:border-brand hover:text-brand-light" onClick={() => onShowTrail(r.id)}>
                          <i className="fa-solid fa-eye" aria-hidden="true" /> View
                        </button>
                      </td>
                    </tr>
                  );
                }}
              />
            </div>
  );
}
