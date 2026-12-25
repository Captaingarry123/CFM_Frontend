/**
 * Windows for items that belong to other departments: vendors, safety records
 * and single rows of read-only lists. Risk & Compliance reads them and may note,
 * recommend or assign, but never changes them here.
 */
import React from 'react';
import ItemFrame from './ItemFrame';
import { Button, Card, RecordTable, Timeline } from '../parts';
import { badgeColumn, buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { formatDate, formatTime, isPast, vendorTone } from '../rules';
import { QHSE_TYPES, qhseStatus, riskOfQhseRecord } from '../qhse';
import { ScreenVendorButton } from '../vendorButtons';
import { useWorkspace } from '../workspaceContext';

/* ---------- vendor ---------- */

const COMPLIANCE_WORKFLOWS = ['WF-SCR', 'WF-SDU', 'WF-GFT', 'WF-VPE', 'WF-NEG'];

export function VendorItem({ id, onClose }) {
  const { model } = useWorkspace();
  const { reference, workflow, title, status, buttons } = useRecordColumns();
  const vendor = model.findVendor(id);
  const { screening } = vendor;
  const records = model.records.filter(
    ({ workflow: type, data }) =>
      COMPLIANCE_WORKFLOWS.includes(type) && (data.partyRef === id || data.vendorName === vendor.name || data.party === vendor.name)
  );
  return (
    <ItemFrame
      title={vendor.name}
      icon="fa-handshake"
      onClose={onClose}
      badge={{ label: vendor.status, tone: vendorTone(vendor.status) }}
      noteKey={`vendor|${id}`}
      about={`Vendor ${vendor.name}`}
      riskId="R06"
      fields={[
        ['ID', model.isLive ? null : vendor.id],
        [model.isLive ? 'Supplies' : 'Categories', vendor.categories.join(', ')],
        ['Country', vendor.country],
        ['Registration number', vendor.registrationNo],
        ['Contact person', vendor.contactName],
        // Only known for sample vendors.
        ['Rating', model.isLive ? null : vendor.rating ? `${vendor.rating.toFixed(1)} / 5` : '—'],
        ['Framework', model.isLive ? null : vendor.framework || '—'],
        [
          'Last screened',
          screening?.date
            ? `${formatDate(screening.date)} — ${screening.result}${screening.decision ? ` → ${screening.decision}` : ''}`
            : 'Never',
        ],
        ['Next screening', `${formatDate(screening?.nextDue)}${isPast(screening?.nextDue) ? ' — OVERDUE' : ''}`],
        ['KYC / licence expiry', vendor.kycExpiry && formatDate(vendor.kycExpiry)],
        ['Insurance expiry', vendor.insuranceExpiry && formatDate(vendor.insuranceExpiry)],
        ['POs', model.isLive ? null : `${vendor.orders} (${vendor.openOrders} open)`],
      ]}
      buttons={<ScreenVendorButton vendor={vendor} />}
    >
      <Card title="Compliance records">
        <RecordTable title={`Compliance records ${vendor.name}`} rows={records} columns={[reference, workflow, title, status, buttons]} />
      </Card>
    </ItemFrame>
  );
}

/* ---------- safety and compliance (QHSE) ---------- */

export function QhseRecordItem({ record, onClose }) {
  return (
    <ItemFrame
      title={`${record.id} — ${record.title}`}
      icon="fa-helmet-safety"
      onClose={onClose}
      badge={qhseStatus(record)}
      noteKey={`qhse|${record.id}`}
      about={`${record.id} ${record.title} (${record.vessel || '—'})`}
      riskId={riskOfQhseRecord(record)}
      suggestion={`Follow up ${record.id} — ${record.title}`}
      fields={[
        ['Type', QHSE_TYPES[record.workflow]?.label],
        ['Vessel', record.vessel || '—'],
        ['Raised', record.createdAt && formatTime(record.createdAt)],
        ['Owned by', 'QHSE portals — actioned there'],
        ...(record.facts || []).map(({ label, value }) => [label, value]),
      ]}
    >
      {record.history?.length ? (
        <Card title="History">
          <Timeline entries={record.history.map((entry) => ({ who: entry.name, when: formatTime(entry.at), text: entry.text }))} />
        </Card>
      ) : null}
    </ItemFrame>
  );
}

export function QhseTypeItem({ id, records, onClose }) {
  const { openItem } = useWorkspace();
  const { label } = QHSE_TYPES[id];
  return (
    <ItemFrame
      title={label}
      icon="fa-helmet-safety"
      onClose={onClose}
      noteKey={`qhse-type|${id}`}
      about={`QHSE — ${label}`}
      riskId={riskOfQhseRecord({ workflow: id })}
    >
      <Card title={`Records (${records.length})`}>
        <RecordTable
          title={label}
          rows={records}
          columns={[
            { key: 'id', label: 'Ref' },
            textColumn('vessel', 'Vessel', (record) => record.vessel || '—'),
            { key: 'title', label: 'Title' },
            badgeColumn('status', 'Status', qhseStatus),
            buttonsColumn((record) => (
              <Button small icon="fa-eye" onClick={() => openItem('qhse-record', { id: record.id, record })}>
                View
              </Button>
            )),
          ]}
        />
      </Card>
    </ItemFrame>
  );
}

/* ---------- one row of a read-only list ---------- */

export function RowItem({ id, title, screen, fields, recordIds = [], onClose }) {
  const { model } = useWorkspace();
  const { reference, title: titleColumn, status, buttons } = useRecordColumns();
  const linked = recordIds.map(model.findRecord).filter(Boolean);
  return (
    <ItemFrame
      title={title}
      icon="fa-eye"
      onClose={onClose}
      noteKey={`row|${screen}|${id}`}
      about={`${title} (${screen})`}
      fields={fields}
    >
      {linked.length ? (
        <Card title="Linked records">
          <RecordTable title={`Records linked to ${title}`} rows={linked} columns={[reference, titleColumn, status, buttons]} />
        </Card>
      ) : null}
    </ItemFrame>
  );
}
