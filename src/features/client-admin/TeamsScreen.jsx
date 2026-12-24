/**
 * Teams: group staff under a lead, following the org chart
 * (e.g. "Crewing Team 1": a Crew Superintendent leading 5 crewing officers).
 *
 * WHY: a team lead sees every vessel their members own or cover, with full
 * detail; members see only their own vessels. So changing a team changes who
 * can see which vessels, and the server asks for a reason on every change.
 * Lead and members must work in the team's department.
 */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Select } from '../../ui';
import { createTeam, listTeams, listUsers, updateTeam } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import HistoryPanel from './HistoryPanel';
import { Button, Field, Panel, ScreenHeader, TextArea, TextInput, useReferenceData } from './parts';

function useDepartmentPeople(departmentCode) {
  const [people, setPeople] = useState([]);
  useEffect(() => {
    let cancelled = false;
    setPeople([]);
    if (!departmentCode) return undefined;
    listUsers({ departmentCode, status: 'active', pageSize: 200 })
      .then((r) => !cancelled && setPeople(r.items || []))
      .catch((e) => !cancelled && toast.error(v2ErrorMessage(e, 'Could not load staff')));
    return () => {
      cancelled = true;
    };
  }, [departmentCode]);
  return people;
}

function TeamForm({ team, departments, onDone, onClose }) {
  const editing = Boolean(team);
  const [name, setName] = useState(team?.name || '');
  const [departmentCode, setDepartmentCode] = useState(team?.departmentCode || 'CRW');
  const [leadUserId, setLeadUserId] = useState(team?.lead?.userId || '');
  const [memberIds, setMemberIds] = useState(() => new Set(team?.members?.map((m) => m.userId) || []));
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  const people = useDepartmentPeople(departmentCode);

  const toggle = (id) =>
    setMemberIds((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const submit = async () => {
    setSaving(true);
    const members = [...memberIds].filter((id) => id !== leadUserId);
    try {
      if (editing) await updateTeam(team.id, { leadUserId, memberIds: members, reason });
      else await createTeam({ name, departmentCode, leadUserId, memberIds: members });
      toast.success(editing ? 'Team updated' : `${name} created`);
      onDone();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not save the team'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Panel
      title={editing ? `Edit ${team.name}` : 'New team'}
      onClose={onClose}
      footer={
        <>
          <Button kind="secondary" onClick={onClose}>{editing ? 'Close' : 'Cancel'}</Button>
          <Button onClick={submit} disabled={saving || !leadUserId || (!editing && name.trim().length < 2) || (editing && reason.trim().length < 5)}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Create team'}
          </Button>
        </>
      }
    >
      <Field label="Team name"><TextInput value={name} onChange={setName} disabled={editing} placeholder="e.g. Crewing Team 1" /></Field>
      <Select label="Department" value={departmentCode} onChange={setDepartmentCode} options={departments} disabled={editing} />
      <Select
        label="Team lead"
        value={leadUserId}
        onChange={setLeadUserId}
        placeholder="Choose the lead"
        options={people.map((p) => ({ value: p.id, label: `${p.fullName} — ${p.roleName}` }))}
      />
      <div className="sm:col-span-2">
        <div className="!mb-1 !text-xs font-medium text-dx-muted">Members ({[...memberIds].filter((id) => id !== leadUserId).length})</div>
        <div className="grid max-h-56 gap-1 overflow-y-auto rounded-[var(--dx-radius-sm)] border border-dx-border !p-2 sm:grid-cols-2">
          {people.filter((p) => p.id !== leadUserId).map((p) => (
            <label key={p.id} className="flex items-center gap-2 !text-xs">
              <input type="checkbox" checked={memberIds.has(p.id)} onChange={() => toggle(p.id)} />
              {p.fullName} <span className="text-dx-muted">({p.roleName})</span>
            </label>
          ))}
          {!people.length ? <p className="!text-xs text-dx-muted">No active staff in this department yet.</p> : null}
        </div>
      </div>
      {editing ? (
        <div className="sm:col-span-2">
          <Field label="Reason for this change" hint="Required: it changes who can see which vessels.">
            <TextArea value={reason} onChange={setReason} />
          </Field>
        </div>
      ) : null}
    </Panel>
  );
}

export default function TeamsScreen() {
  const { refData } = useReferenceData();
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    listTeams()
      .then((r) => !cancelled && setTeams(r.items || []))
      .catch((e) => !cancelled && toast.error(v2ErrorMessage(e, 'Could not load teams')))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [version]);

  const departments = useMemo(() => (refData?.departments || []).map((d) => ({ value: d.code, label: d.name })), [refData]);
  const deptName = (code) => departments.find((d) => d.value === code)?.label || code;

  const columns = [
    { key: 'name', label: 'Team' },
    { key: 'departmentCode', label: 'Department', render: (t) => deptName(t.departmentCode), exportValue: (t) => deptName(t.departmentCode) },
    { key: 'lead', label: 'Lead', render: (t) => t.lead?.name || '—', exportValue: (t) => t.lead?.name || '' },
    { key: 'members', label: 'Members', render: (t) => t.members.map((m) => m.name).join(', ') || '—', exportValue: (t) => t.members.map((m) => m.name).join(', ') },
  ];

  const done = () => {
    setMode(null);
    setVersion((v) => v + 1);
  };

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title="Teams" subtitle="A team lead sees every vessel their members are responsible for.">
        <Button onClick={() => setMode('new')}>
          <i className="fa-solid fa-people-group !mr-1" aria-hidden="true" /> New team
        </Button>
      </ScreenHeader>

      {mode === 'new' ? <TeamForm departments={departments} onDone={done} onClose={() => setMode(null)} /> : null}
      {mode && mode !== 'new' ? (
        <div className="!space-y-3">
          <TeamForm key={mode.id} team={mode} departments={departments} onDone={done} onClose={() => setMode(null)} />
          <HistoryPanel entityType="team" entityId={mode.id} title={mode.name} />
        </div>
      ) : null}

      <DataTable
        columns={columns}
        rows={teams}
        loading={loading}
        onRowClick={(t) => setMode(t)}
        emptyMessage="No teams yet"
        report={{ title: 'Teams' }}
      />
    </section>
  );
}
