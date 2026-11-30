import React, { useState } from 'react';
import { ESC, TERMS, RL, WF, SUP } from '../shared/constants/data';
import { PagedTable } from './PagedTable';

/**
 * EscalationMatrixScreen - Shared 5-tab Governance Matrix
 * Reference: Doc 00 Section 11 & Section 12
 * 
 * 5 Tabs:
 * 1. Event Escalation Matrix (Notification rules, levels 1 & 2)
 * 2. SLA Auto-Escalation (Reminders at 75% SLA, breach to supervisor)
 * 3. Severity Classification (Levels 1 to 5: People, Environment, Assets, Regulatory)
 * 4. Approval Authority (L1 to L6 financial & decision limits)
 * 5. Status & Terminology (Mandatory vocabulary from Doc 00 Section 12)
 */
export function EscalationMatrixScreen({ currentRole, myLevel }) {
  const [activeTab, setActiveTab] = useState('events');
  const roleLabel = RL[currentRole] || currentRole;
  const highlightRole = (text) => {
    if (!roleLabel || !text.includes(roleLabel)) return text;
    return text.split(roleLabel).map((part, index) => (
      <React.Fragment key={index}>
        {index > 0 && <mark className="rounded bg-brand-glow px-1 font-semibold text-brand-light">{roleLabel}</mark>}
        {part}
      </React.Fragment>
    ));
  };

  // Build SLA escalation list dynamically from Workflows
  const slaList = [];
  Object.entries(WF).forEach(([wfId, w]) => {
    w.steps.forEach((step, sIdx) => {
      if (!/\d/.test(step[2]) || step[0] === 'SYS') return;
      const supervisor = SUP[step[0]];
      if (!supervisor) return;
      slaList.push({
        wfName: w.short,
        stepNum: sIdx + 1,
        stepAction: step[1],
        ownerRole: step[0],
        sla: step[2],
        escalateTo: supervisor,
        nextEscalate: SUP[supervisor] || '—'
      });
    });
  });

  return (
    <div className="block animate-[fadeIn_0.15s_ease-in-out]">
      <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Escalation Matrix</h2>
          <div className="mt-0.5 text-[11.5px] text-text2">When you chase, and when it goes up</div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="mb-4 flex w-fit flex-wrap gap-0.5 rounded-lg bg-card2 p-[3px]">
        <button
          className={activeTab === 'events' ? 'cursor-pointer whitespace-nowrap rounded-md border-none bg-brand px-3.5 py-1.5 text-[11.5px] font-semibold text-white' : 'cursor-pointer whitespace-nowrap rounded-md border-none bg-transparent px-3.5 py-1.5 text-[11.5px] font-semibold text-text2 transition-all hover:bg-navy3 hover:text-text'}
          onClick={() => setActiveTab('events')}
        >
          Event Escalation Matrix
        </button>
        <button
          className={activeTab === 'sla' ? 'cursor-pointer whitespace-nowrap rounded-md border-none bg-brand px-3.5 py-1.5 text-[11.5px] font-semibold text-white' : 'cursor-pointer whitespace-nowrap rounded-md border-none bg-transparent px-3.5 py-1.5 text-[11.5px] font-semibold text-text2 transition-all hover:bg-navy3 hover:text-text'}
          onClick={() => setActiveTab('sla')}
        >
          SLA Auto-Escalation
        </button>
        <button
          className={activeTab === 'severity' ? 'cursor-pointer whitespace-nowrap rounded-md border-none bg-brand px-3.5 py-1.5 text-[11.5px] font-semibold text-white' : 'cursor-pointer whitespace-nowrap rounded-md border-none bg-transparent px-3.5 py-1.5 text-[11.5px] font-semibold text-text2 transition-all hover:bg-navy3 hover:text-text'}
          onClick={() => setActiveTab('severity')}
        >
          Severity Classification
        </button>
        <button
          className={activeTab === 'authority' ? 'cursor-pointer whitespace-nowrap rounded-md border-none bg-brand px-3.5 py-1.5 text-[11.5px] font-semibold text-white' : 'cursor-pointer whitespace-nowrap rounded-md border-none bg-transparent px-3.5 py-1.5 text-[11.5px] font-semibold text-text2 transition-all hover:bg-navy3 hover:text-text'}
          onClick={() => setActiveTab('authority')}
        >
          Approval Authority
        </button>
        <button
          className={activeTab === 'terms' ? 'cursor-pointer whitespace-nowrap rounded-md border-none bg-brand px-3.5 py-1.5 text-[11.5px] font-semibold text-white' : 'cursor-pointer whitespace-nowrap rounded-md border-none bg-transparent px-3.5 py-1.5 text-[11.5px] font-semibold text-text2 transition-all hover:bg-navy3 hover:text-text'}
          onClick={() => setActiveTab('terms')}
        >
          Status &amp; Terminology
        </button>
      </div>

      {/* Tab 1: Event Escalation */}
      {activeTab === 'events' && (
        <div>
          <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-[#7cc0f5]">
            <i className="fa-solid fa-circle-info"></i>
            <div>
              Who must be told, by when, and who it goes to next if nobody acts. Rows mentioning{' '}
              <span className="rounded bg-brand-glow px-1 py-px font-semibold text-brand-light">{RL[currentRole]}</span> involve you.
            </div>
          </div>
          <PagedTable
            items={ESC.events}
            pageSize={8}
            emptyColSpan={6}
            headers={['Event', 'Severity', 'Immediate Notification', 'Escalation Level 1', 'Escalation Level 2', 'Final / External']}
            renderRow={(r) => {
              const isHighSev = r[1].includes('5') || r[1].includes('4');
              const isMedSev = r[1].includes('3');
              return (
                <tr key={r[0]}>
                  <td>
                    <strong>{r[0]}</strong>
                  </td>
                  <td>
                    <span className={`${isHighSev ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]' : isMedSev ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]'}`}>
                      {r[1]}
                    </span>
                  </td>
                  {r.slice(2).map((text, index) => <td key={index}>{highlightRole(text)}</td>)}
                </tr>
              );
            }}
          />
        </div>
      )}

      {/* Tab 2: SLA Auto-Escalation */}
      {activeTab === 'sla' && (
        <div>
          <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-[#7cc0f5]">
            <i className="fa-solid fa-robot"></i>
            <div>
              DexCentral sends a reminder at 75% of each step's SLA and auto-escalates to the next level up when the SLA is breached. Highlighted rows are steps you own or receive.
            </div>
          </div>
          <PagedTable
            items={slaList}
            pageSize={8}
            emptyColSpan={7}
            headers={['Workflow', 'Step', 'Owner', 'SLA', 'Reminder', 'On Breach', 'Still Not Actioned']}
            renderRow={(item) => {
              const isMine = item.ownerRole === currentRole || item.escalateTo === currentRole;
              return (
                <tr key={`${item.wfName}-${item.stepNum}-${item.ownerRole}`} className={isMine ? 'bg-white/[0.025] [&>td:first-child]:shadow-[inset_3px_0_0_var(--brand)]' : ''}>
                  <td>{item.wfName}</td>
                  <td>
                    {item.stepNum}. {item.stepAction}
                  </td>
                  <td>{RL[item.ownerRole] || item.ownerRole}</td>
                  <td>{item.sla}</td>
                  <td>At 75% of SLA → {RL[item.ownerRole] || item.ownerRole}</td>
                  <td>
                    <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">→ {RL[item.escalateTo] || item.escalateTo}</span>
                  </td>
                  <td>
                    {item.nextEscalate !== '—'
                      ? `+50% more → ${RL[item.nextEscalate] || item.nextEscalate}`
                      : '—'}
                  </td>
                </tr>
              );
            }}
          />
        </div>
      )}

      {/* Tab 3: Severity */}
      {activeTab === 'severity' && (
        <PagedTable
          items={ESC.severity}
          pageSize={8}
          emptyColSpan={6}
          headers={['Severity', 'People', 'Environment', 'Asset / Cost', 'Reputation / Regulatory', 'Report Within']}
          renderRow={(r) => (
            <tr key={r[0]}>
              <td>
                <span className={({green: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]', red: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]', gold: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold', blue: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]', teal: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(15,196,181,0.28)] bg-[rgba(15,196,181,0.14)] text-[#0fc4b5]', gray: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2', purple: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]', brand: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light'})[r[6]] || 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2'}>{r[0]}</span>
              </td>
              <td>{r[1]}</td>
              <td>{r[2]}</td>
              <td>{r[3]}</td>
              <td>{r[4]}</td>
              <td>{r[5]}</td>
            </tr>
          )}
        />
      )}

      {/* Tab 4: Approval Authority */}
      {activeTab === 'authority' && (
        <PagedTable
          items={ESC.authority}
          pageSize={8}
          emptyColSpan={7}
          headers={['Decision', 'L1 Safety Asst.', 'L2 Fleet Safety Off.', 'L3 Supt. / Coordinators', 'L4 Safety / QHSE Mgr', 'L5 DPA', 'L6 MD']}
          renderRow={(r) => (
            <tr key={r[0]}>
              <td>
                <strong>{r[0]}</strong>
              </td>
              <td className={myLevel === 1 ? 'bg-brand-glow font-bold text-brand-light' : ''}>{r[1]}</td>
              <td className={myLevel === 2 ? 'bg-brand-glow font-bold text-brand-light' : ''}>{r[2]}</td>
              <td className={myLevel === 3 ? 'bg-brand-glow font-bold text-brand-light' : ''}>{r[3]}</td>
              <td className={myLevel === 4 ? 'bg-brand-glow font-bold text-brand-light' : ''}>{r[4]}</td>
              <td className={myLevel === 5 ? 'bg-brand-glow font-bold text-brand-light' : ''}>{r[5]}</td>
              <td className={myLevel === 6 ? 'bg-brand-glow font-bold text-brand-light' : ''}>{r[6]}</td>
            </tr>
          )}
        />
      )}

      {/* Tab 5: Status & Terminology */}
      {activeTab === 'terms' && (
        <div>
          <div className="mb-2.5 flex items-start gap-2.5 rounded-[9px] border border-[rgba(26,143,227,0.25)] bg-[rgba(26,143,227,0.08)] px-3.5 py-2.5 text-xs leading-normal text-[#7cc0f5]">
            <i className="fa-solid fa-book"></i>
            <div>
              These words have fixed meanings on every DexCentral portal (Doc 00 Section 12).{' '}
              <strong>Close Out</strong> is done by the person who executed the work;{' '}
              <strong>Close</strong> is done by the assigner or record owner after verification. Nothing is closed without verification.
            </div>
          </div>
          <div className="mb-3.5 flex flex-wrap gap-3.5">
            <div className="min-w-0 flex-[1_1_calc(50%-7px)] rounded-[11px] border border-border bg-card p-[18px] ">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[13px] font-bold text-text-strong">Record statuses</h3>
              </div>
              <PagedTable
                items={TERMS.status}
                pageSize={8}
                emptyColSpan={2}
                renderRow={(r) => (
                  <tr key={r[0]}>
                    <td style={{ width: 150 }}>
                      <span className={({green: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]', red: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]', gold: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold', blue: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]', teal: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(15,196,181,0.28)] bg-[rgba(15,196,181,0.14)] text-[#0fc4b5]', gray: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2', purple: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]', brand: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light'})[r[1]] || 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2'}>{r[0]}</span>
                    </td>
                    <td>{r[2]}</td>
                  </tr>
                )}
              />
            </div>
            <div className="min-w-0 flex-[1_1_calc(50%-7px)] rounded-[11px] border border-border bg-card p-[18px] ">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[13px] font-bold text-text-strong">Task statuses</h3>
              </div>
              <PagedTable
                items={TERMS.task}
                pageSize={8}
                emptyColSpan={2}
                renderRow={(r) => (
                  <tr key={r[0]}>
                    <td style={{ width: 220 }}>
                      <span className={({green: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]', red: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]', gold: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold', blue: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]', teal: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(15,196,181,0.28)] bg-[rgba(15,196,181,0.14)] text-[#0fc4b5]', gray: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2', purple: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]', brand: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light'})[r[1]] || 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2'}>{r[0]}</span>
                    </td>
                    <td>{r[2]}</td>
                  </tr>
                )}
              />
            </div>
          </div>
          <div className="rounded-[11px] border border-border bg-card p-[18px] " style={{ marginBottom: 14 }}>
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[13px] font-bold text-text-strong">Escalation statuses</h3>
            </div>
            <PagedTable
              items={TERMS.esc || []}
              pageSize={8}
              emptyColSpan={2}
              renderRow={(r) => (
                <tr key={r[0]}>
                  <td style={{ width: 220 }}>
                    <span className={({green: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]', red: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]', gold: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold', blue: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(26,143,227,0.28)] bg-[rgba(26,143,227,0.14)] text-[#1a8fe3]', teal: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(15,196,181,0.28)] bg-[rgba(15,196,181,0.14)] text-[#0fc4b5]', gray: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2', purple: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(142,68,173,0.28)] bg-[rgba(142,68,173,0.14)] text-[#a855f7]', brand: 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-white/20 bg-brand-glow text-brand-light'})[r[1]] || 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2'}>{r[0]}</span>
                  </td>
                  <td>{r[2]}</td>
                </tr>
              )}
            />
          </div>
          <div className="rounded-[11px] border border-border bg-card p-[18px] ">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[13px] font-bold text-text-strong">Actions (button names)</h3>
            </div>
            <PagedTable
              items={TERMS.actions}
              pageSize={8}
              emptyColSpan={2}
              renderRow={(r) => (
                <tr key={r[0]}>
                  <td style={{ width: 150 }}>
                    <strong>{r[0]}</strong>
                  </td>
                  <td>{r[1]}</td>
                </tr>
              )}
            />
          </div>
        </div>
      )}
    </div>
  );
}
