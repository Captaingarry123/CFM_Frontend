/**
 * The certificates the ship holds now, the first to expire on top.
 *
 * WHY the server makes this list: a ship keeps dozens of certificates with a record for each
 * endorsement, so the newest of each cannot be picked from one page of records.
 */
import React, { useEffect, useState } from 'react';
import { DataTable, Select } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { listShipCertificates } from '../../services/v2/formsApi';
import { Field, TextInput } from '../client-admin/parts';
import { onFormSent } from './formDialogs';
import { localToday } from './postedLists';
import { certificateMatches, expiryText, holds, SOON_DAYS, surveyText } from './shipLists';

const SHOW = [
  { value: '', label: 'All' },
  { value: 'expiry', label: `Expired or within ${SOON_DAYS} days` },
  { value: 'survey', label: 'Survey due, open or overdue' },
];

export default function CertificateList({ onOpen }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(0);
  const [show, setShow] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => onFormSent(() => setSent((n) => n + 1)), []);
  useEffect(() => {
    let left = false;
    listShipCertificates()
      .then((r) => !left && (setItems(r.items), setError('')))
      .catch((e) => !left && (setItems(null), setError(v2ErrorMessage(e, 'Could not load the certificates'))));
    return () => {
      left = true;
    };
  }, [sent]);

  if (error) return <p role="alert" className="!text-xs">{error}</p>;
  const today = localToday();
  const rows = (items || []).filter((c) => certificateMatches(c, show, today) && holds([c.certificate, c.item, c.number, c.issuedBy, c.vessel.name], search));
  const ships = new Set((items || []).map((c) => c.vessel.id)).size;
  const text = (key, label, value) => ({ key, label, render: value, exportValue: value });
  const columns = [
    text('certificate', 'Certificate', (c) => [c.certificate, c.item].filter(Boolean).join(', ')),
    ...(ships > 1 ? [text('vessel', 'Vessel', (c) => c.vessel.name)] : []),
    text('number', 'Number', (c) => c.number || '—'),
    text('issuedBy', 'Issued by', (c) => c.issuedBy || '—'),
    text('kind', 'Kind', (c) => c.kind || '—'),
    text('expiresOn', 'Expires', (c) => expiryText(c.expiresOn, today)),
    text('survey', 'Next survey', (c) => surveyText(c, today)),
    text('checked', 'Checked', (c) => (c.checked ? 'Yes' : `Waiting: ${c.waitingOn || 'review'}`)),
  ];
  return (
    <section aria-label="Certificates on board" className="!space-y-2">
      <h3 className="!text-sm font-semibold !text-dx-text">Certificates on board</h3>
      <div className="flex flex-wrap items-end gap-2">
        <Select label="Show" value={show} onChange={setShow} options={SHOW} />
        <Field label="Search certificates"><TextInput value={search} onChange={setSearch} placeholder="Name, number or issuer" /></Field>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        loading={!items}
        onRowClick={(c) => onOpen(c.id)}
        emptyMessage={items?.length ? 'None match these filters' : 'No certificates recorded yet. Add each one with its scan.'}
        report={{ title: 'Certificates on board', subtitle: `${rows.length} certificates on ${today}` }}
      />
    </section>
  );
}
