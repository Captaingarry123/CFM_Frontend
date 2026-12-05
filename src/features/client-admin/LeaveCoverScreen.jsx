/**
 * Leave cover: when someone goes on leave, a colleague in the same area takes
 * their vessels for fixed dates, then the vessels switch back automatically.
 *
 * WHY:
 * - Cover always has an end date, so nobody has to remember to hand vessels back.
 * - The person on leave keeps ownership (history stays correct); the colleague
 *   sees and works the vessels only during the cover dates.
 * - The colleague must hold a role that owns vessels in the same area
 *   (a crewing officer covers a crewing officer). The server checks this.
 * - A reason is required and goes into each vessel assignment's history.
 */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Select } from '../../ui';
import { createLeaveCover, dayStart, getUserPortfolio, listUsers, toDay } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { Button, Field, Panel, ScreenHeader, TextArea, TextInput, useReferenceData } from './parts';

const inDays = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

/** Assignments that are live now or later (not ended, not expired). */
export function currentAssignments(items = [], now = new Date()) {
  return items.filter((a) => !a.endedAt && (!a.validUntil || new Date(a.validUntil) > now));
}

export default function LeaveCoverScreen() {
  const { refData } = useReferenceData();
  const [areaCode, setAreaCode] = useState('CRW');
  const [people, setPeople] = useState([]);
  const [userId, setUserId] = useState('');
  const [coverUserId, setCoverUserId] = useState('');
  const [from, setFrom] = useState(inDays(0));
  const [until, setUntil] = useState(inDays(30));
  const [reason, setReason] = useState('');
  const [portfolio, setPortfolio] = useState([]);
  const [loadingPortfolio, setLoadingPortfolio] = useState(false);
  const [saving, setSaving] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setPeople([]);
    setUserId('');
    setCoverUserId('');
    listUsers({ assignmentArea: areaCode, status: 'active', pageSize: 200 })
      .then((r) => !cancelled && setPeople(r.items || []))
      .catch((e) => !cancelled && toast.error(v2ErrorMessage(e, 'Could not load staff')));
    return () => {
      cancelled = true;
    };
  }, [areaCode]);

  useEffect(() => {
    let cancelled = false;
    setPortfolio([]);
    if (!userId) return undefined;
    setLoadingPortfolio(true);
    getUserPortfolio(userId)
      .then((r) => !cancelled && setPortfolio(currentAssignments(r.items)))
      .catch((e) => !cancelled && toast.error(v2ErrorMessage(e, 'Could not load vessels')))
      .finally(() => !cancelled && setLoadingPortfolio(false));
    return () => {
      cancelled = true;
    };
  }, [userId, version]);

  const areaOptions = useMemo(() => (refData?.areas || []).map((a) => ({ value: a.code, label: a.name })), [refData]);
  const personOptions = people.map((p) => ({ value: p.id, label: `${p.fullName} — ${p.roleName}` }));
  const nameOf = (id) => people.find((p) => p.id === id)?.fullName || '';

  const submit = async () => {
    setSaving(true);
    try {
      const res = await createLeaveCover({ userId, coverUserId, validFrom: dayStart(from), validUntil: dayStart(until), reason });
      toast.success(`${res.items.length} vessel(s) covered by ${nameOf(coverUserId)} until ${until}`);
      setReason('');
      setVersion((v) => v + 1);
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Cover was not set'));
    } finally {
      setSaving(false);
    }
  };

  const columns = [
    { key: 'vesselName', label: 'Vessel' },
    { key: 'areaCode', label: 'Area', width: '60px' },
    {
      key: 'kind',
      label: 'Type',
      render: (a) => (a.kind === 'cover' ? (a.userId === userId ? 'Covering for a colleague' : `Covered by ${a.userName}`) : 'Owner'),
      exportValue: (a) => (a.kind === 'cover' ? (a.userId === userId ? 'Covering for a colleague' : `Covered by ${a.userName}`) : 'Owner'),
    },
    { key: 'validFrom', label: 'From', render: (a) => toDay(a.validFrom), exportValue: (a) => toDay(a.validFrom) },
    { key: 'validUntil', label: 'Until', render: (a) => toDay(a.validUntil) || 'No end', exportValue: (a) => toDay(a.validUntil) || 'No end' },
  ];

  const ready = userId && coverUserId && userId !== coverUserId && from && until && until > from && reason.trim().length >= 5;

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title="Leave Cover" subtitle="Hand someone's vessels to a colleague for fixed dates. They switch back automatically." />

      <Panel
        title="Set leave cover"
        footer={<Button onClick={submit} disabled={saving || !ready}>{saving ? 'Saving…' : 'Set cover'}</Button>}
      >
        <Select label="Area" value={areaCode} onChange={setAreaCode} options={areaOptions} />
        <Select label="Person going on leave" value={userId} onChange={setUserId} options={personOptions} placeholder="Choose a person" />
        <Select
          label="Covered by"
          value={coverUserId}
          onChange={setCoverUserId}
          options={personOptions.filter((p) => p.value !== userId)}
          placeholder="Choose a colleague"
        />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Leave from"><TextInput type="date" value={from} onChange={setFrom} /></Field>
          <Field label="Back on"><TextInput type="date" value={until} onChange={setUntil} /></Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Reason (required)"><TextArea value={reason} onChange={setReason} placeholder="e.g. Annual leave" /></Field>
        </div>
      </Panel>

      {userId ? (
        <DataTable
          columns={columns}
          rows={portfolio}
          loading={loadingPortfolio}
          emptyMessage={`${nameOf(userId)} has no current vessels`}
          report={{ title: `Vessels: ${nameOf(userId)}`, subtitle: 'Current and upcoming responsibilities' }}
        />
      ) : null}
    </section>
  );
}
