import React from 'react';

export const DpaCreateRecordScreen = ({
  onOpenForm,
  onOpenModal
}) => {
  const trigger = (id) => {
    if (typeof onOpenModal === 'function') onOpenModal(id);
    else if (typeof onOpenForm === 'function') onOpenForm(id);
  };

  const recordTypes = [
    {
      group: 'Financial & Budget (L5 DPA Authority)',
      tiles: [
        {
          id: 'f-alloc',
          title: 'Allocate Funds',
          desc: 'Transfer funds from Unallocated Pool to Safety / QHSE budget lines (holder acknowledges)',
          icon: 'fa-hand-holding-dollar',
          color: 'var(--brand)',
          action: () => trigger('f-alloc')
        },
        {
          id: 'f-frl-req',
          title: 'Request Fund Release',
          desc: 'Request quarterly budget tranche release from Finance into QHSE Cost Centre',
          icon: 'fa-building-columns',
          color: '#1a8fe3',
          action: () => trigger('f-frl-req')
        },
        {
          id: 'f-claim',
          title: 'Already Paid — Claim',
          desc: 'Record retrospective emergency expenditure paid in port or by ship cash',
          icon: 'fa-receipt',
          color: 'var(--gold)',
          action: () => trigger('f-claim')
        }
      ]
    },
    {
      group: 'Management & Directives',
      tiles: [
        {
          id: 'm-assign',
          title: 'Assign Task to Manager',
          desc: 'Issue official task to Safety Manager or QHSE Manager with SLA deadline',
          icon: 'fa-list-check',
          color: 'var(--brand)',
          action: () => trigger('m-assign')
        },
        {
          id: 'm-escalate',
          title: 'Escalate to MD Director',
          desc: 'Escalate critical safety risk, detention risk, or major capital budget requirement (> $50k)',
          icon: 'fa-arrow-up-right-from-square',
          color: 'var(--danger)',
          action: () => trigger('m-escalate')
        },
        {
          id: 'm-vessel-notify',
          title: 'Issue Safety Alert / Directive',
          desc: 'Transmit mandatory fleet safety circular, urgent alert, or inspection directive to all vessels',
          icon: 'fa-bullhorn',
          color: '#0fc4b5',
          action: () => trigger('m-vessel-notify')
        },
        {
          id: 'f-doc-cr',
          title: 'SMS Change Request',
          desc: 'Propose revision or amendment to Safety Management System manuals (WF-DOC)',
          icon: 'fa-file-pen',
          color: 'var(--purple)',
          action: () => trigger('f-doc-cr')
        }
      ]
    },
    {
      group: 'Audit, Compliance & Inspections',
      tiles: [
        {
          id: 'm-ncr',
          title: 'Raise Non-Conformity (NCR)',
          desc: 'Log major or minor non-conformity against ISM Code Section 1–12',
          icon: 'fa-circle-exclamation',
          color: 'var(--danger)',
          action: () => trigger('m-ncr')
        },
        {
          id: 'm-audit',
          title: 'Plan Internal Audit',
          desc: 'Schedule shipboard or company shore-based internal ISM/ISPS safety audit',
          icon: 'fa-magnifying-glass',
          color: 'var(--gold)',
          action: () => trigger('m-audit')
        },
        {
          id: 'm-ext-audit',
          title: 'Log External Audit',
          desc: 'Record Flag State, Classification Society (DNV/BV/LR) or OCIMF SIRE inspection report',
          icon: 'fa-building-shield',
          color: '#1a8fe3',
          action: () => trigger('m-ext-audit')
        },
        {
          id: 'm-inspection',
          title: 'Schedule Vessel Inspection',
          desc: 'Schedule DPA ship visit, pre-PSC readiness survey or pre-vetting inspection',
          icon: 'fa-clipboard-check',
          color: 'var(--success)',
          action: () => trigger('m-inspection')
        },
        {
          id: 'f-drill-sched',
          title: 'Schedule Mandatory Drill',
          desc: 'Issue official drill requirement (SOLAS III/19 Fire, MOB, Abandon Ship, Enclosed Space)',
          icon: 'fa-person-running',
          color: 'var(--brand)',
          action: () => trigger('f-drill-sched')
        },
        {
          id: 'm-investigate',
          title: 'Initiate Incident Investigation',
          desc: 'Appoint Lead Investigator & commission 5-Why / Root Cause Analysis investigation team',
          icon: 'fa-searchengin',
          color: 'var(--danger)',
          action: () => trigger('m-investigate')
        }
      ]
    }
  ];

  return (
    <div className="screen active" id="s-create">
      <div className="sh">
        <div>
          <h2>Create Record</h2>
          <div className="sub">
            Records you can raise under DPA authority. Each record enters its approved maritime workflow upon submission.
          </div>
        </div>
      </div>

      {recordTypes.map((group) => (
        <div key={group.group} style={{ marginBottom: 24 }}>
          <h4 className="subh">{group.group}</h4>
          <div className="tiles">
            {group.tiles.map((tile) => (
              <div
                key={tile.id}
                className="tile"
                onClick={tile.action}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && tile.action()}
              >
                <div
                  className="ti"
                  style={{
                    color: tile.color,
                    background: `${tile.color}15`,
                    borderColor: `${tile.color}35`
                  }}
                >
                  <i className={`fa-solid ${tile.icon}`}></i>
                </div>
                <div>
                  <div className="tn">{tile.title}</div>
                  <div className="td">{tile.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DpaCreateRecordScreen;
