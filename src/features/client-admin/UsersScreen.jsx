/**
 * Users: create shore and vessel staff logins with an access window
 * (valid from, optional expiry), change role or status, see each user's history.
 *
 * WHY the rules on this screen:
 * - Every login has a start date, and contract or temporary staff get an end date.
 *   The server refuses sign-in outside that window and ends open sessions
 *   when access is removed or a user is suspended.
 * - Changing a role, status or access dates is an access change: the server
 *   requires a reason and stores it in the audit trail, so the form asks for it.
 * - Temporary passwords are at least 12 characters. They are shown once here and
 *   never stored in the browser.
 */
import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable, Pagination, Select } from '../../ui';
import { createUser, dayStart, listUsers, toDay, updateUser } from '../../services/v2/clientAdminApi';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import HistoryPanel from './HistoryPanel';
import useServerList from './useServerList';
import { Button, Field, Panel, ScreenHeader, StatusBadge, TextArea, TextInput, useReferenceData } from './parts';

const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
];

const today = () => new Date().toISOString().slice(0, 10);

/** Role dropdown grouped by department, e.g. "HR & Crewing — Crewing Officer". */
export function roleOptions(refData) {
  if (!refData) return [];
  const dept = Object.fromEntries(refData.departments.map((d) => [d.code, d.name]));
  return refData.roles.map((r) => ({ value: r.key, label: `${dept[r.departmentCode] || r.departmentCode} — ${r.name}` }));
}

/** Which fields of an edit count as an access change (reason required). */
export function accessChanged(user, form) {
  return (
    form.roleKey !== user.roleKey ||
    form.status !== user.status ||
    form.accessValidFrom !== toDay(user.accessValidFrom) ||
    (form.accessValidUntil || '') !== toDay(user.accessValidUntil)
  );
}

function CreateUserPanel({ refData, onDone, onClose }) {
  const [form, setForm] = useState({ email: '', fullName: '', roleKey: '', temporaryPassword: '', accessValidFrom: today(), accessValidUntil: '' });
  const [saving, setSaving] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    setSaving(true);
    try {
      await createUser({
        email: form.email,
        fullName: form.fullName,
        roleKey: form.roleKey,
        temporaryPassword: form.temporaryPassword,
        accessValidFrom: dayStart(form.accessValidFrom),
        accessValidUntil: form.accessValidUntil ? dayStart(form.accessValidUntil) : null,
      });
      toast.success(`Login created for ${form.fullName}`);
      onDone();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not create the user'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Panel
      title="New user"
      onClose={onClose}
      footer={
        <>
          <Button kind="secondary" onClick={onClose}>Cancel</Button>
          <Button onClick={submit} disabled={saving || !form.email || !form.fullName || !form.roleKey}>
            {saving ? 'Saving…' : 'Create user'}
          </Button>
        </>
      }
    >
      <Field label="Full name"><TextInput value={form.fullName} onChange={set('fullName')} /></Field>
      <Field label="Email (used to sign in)"><TextInput type="email" value={form.email} onChange={set('email')} /></Field>
      <Select label="Role" value={form.roleKey} onChange={set('roleKey')} options={roleOptions(refData)} placeholder="Choose a role" />
      <Field label="Temporary password" hint="At least 12 characters. Share it privately; the user changes it at first sign-in.">
        <TextInput type="password" autoComplete="new-password" value={form.temporaryPassword} onChange={set('temporaryPassword')} />
      </Field>
      <Field label="Access from"><TextInput type="date" value={form.accessValidFrom} onChange={set('accessValidFrom')} /></Field>
      <Field label="Access until" hint="Leave empty for permanent staff.">
        <TextInput type="date" value={form.accessValidUntil} onChange={set('accessValidUntil')} />
      </Field>
    </Panel>
  );
}

function EditUserPanel({ user, refData, onDone, onClose }) {
  const [form, setForm] = useState({
    fullName: user.fullName,
    roleKey: user.roleKey,
    status: user.status,
    accessValidFrom: toDay(user.accessValidFrom),
    accessValidUntil: toDay(user.accessValidUntil),
    reason: '',
  });
  const [saving, setSaving] = useState(false);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const needsReason = accessChanged(user, form);

  const submit = async () => {
    const body = {};
    if (form.fullName !== user.fullName) body.fullName = form.fullName;
    if (form.roleKey !== user.roleKey) body.roleKey = form.roleKey;
    if (form.status !== user.status) body.status = form.status;
    if (form.accessValidFrom !== toDay(user.accessValidFrom)) body.accessValidFrom = dayStart(form.accessValidFrom);
    if ((form.accessValidUntil || '') !== toDay(user.accessValidUntil)) body.accessValidUntil = form.accessValidUntil ? dayStart(form.accessValidUntil) : null;
    if (!Object.keys(body).length) {
      toast('Nothing changed');
      return;
    }
    if (needsReason) body.reason = form.reason;
    setSaving(true);
    try {
      await updateUser(user.id, body);
      toast.success('Saved');
      onDone();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not save'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="!space-y-3">
      <Panel
        title={`Edit ${user.fullName}`}
        onClose={onClose}
        footer={
          <>
            <Button kind="secondary" onClick={onClose}>Close</Button>
            <Button onClick={submit} disabled={saving || (needsReason && form.reason.trim().length < 5)}>
              {saving ? 'Saving…' : 'Save changes'}
            </Button>
          </>
        }
      >
        <Field label="Full name"><TextInput value={form.fullName} onChange={set('fullName')} /></Field>
        <Field label="Email"><TextInput value={user.email} onChange={() => {}} disabled /></Field>
        <Select label="Role" value={form.roleKey} onChange={set('roleKey')} options={roleOptions(refData)} />
        <Select label="Status" value={form.status} onChange={set('status')} options={STATUS_OPTIONS.slice(1)} />
        <Field label="Access from"><TextInput type="date" value={form.accessValidFrom} onChange={set('accessValidFrom')} /></Field>
        <Field label="Access until" hint="Empty means no end date.">
          <TextInput type="date" value={form.accessValidUntil} onChange={set('accessValidUntil')} />
        </Field>
        {needsReason ? (
          <div className="sm:col-span-2">
            <Field label="Reason for this access change" hint="Required. Stored in the history with your name.">
              <TextArea value={form.reason} onChange={set('reason')} />
            </Field>
          </div>
        ) : null}
      </Panel>
      <HistoryPanel entityType="user" entityId={user.id} title={user.fullName} />
    </div>
  );
}

export default function UsersScreen() {
  const { refData } = useReferenceData();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [departmentCode, setDepartmentCode] = useState('');
  const [mode, setMode] = useState(null); // null | 'new' | user object
  const list = useServerList(listUsers, { search, status, departmentCode });

  const deptOptions = useMemo(
    () => [{ value: '', label: 'All departments' }, ...(refData?.departments || []).map((d) => ({ value: d.code, label: d.name }))],
    [refData]
  );

  const columns = [
    { key: 'fullName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'roleName', label: 'Role' },
    { key: 'departmentCode', label: 'Dept' },
    { key: 'status', label: 'Status', render: (r) => <StatusBadge status={r.status} />, exportValue: (r) => r.status },
    { key: 'accessValidFrom', label: 'Access from', render: (r) => toDay(r.accessValidFrom), exportValue: (r) => toDay(r.accessValidFrom) },
    { key: 'accessValidUntil', label: 'Access until', render: (r) => toDay(r.accessValidUntil) || 'No end', exportValue: (r) => toDay(r.accessValidUntil) || 'No end' },
  ];

  const done = () => {
    setMode(null);
    list.reload();
  };

  return (
    <section className="!space-y-3 !p-4 text-dx-text">
      <ScreenHeader title="Users" subtitle="Logins for shore and vessel staff, with access dates.">
        <Field label="Search"><TextInput value={search} onChange={setSearch} placeholder="Name or email" /></Field>
        <Select label="Department" value={departmentCode} onChange={setDepartmentCode} options={deptOptions} />
        <Select label="Status" value={status} onChange={setStatus} options={STATUS_OPTIONS} />
        <Button onClick={() => setMode('new')}>
          <i className="fa-solid fa-user-plus !mr-1" aria-hidden="true" /> New user
        </Button>
      </ScreenHeader>

      {mode === 'new' ? <CreateUserPanel refData={refData} onDone={done} onClose={() => setMode(null)} /> : null}
      {mode && mode !== 'new' ? <EditUserPanel key={mode.id} user={mode} refData={refData} onDone={done} onClose={() => setMode(null)} /> : null}

      {list.error ? <p className="!text-xs text-dx-danger">{list.error}</p> : null}
      <DataTable
        columns={columns}
        rows={list.rows}
        loading={list.loading}
        paginate={false}
        onRowClick={(r) => setMode(r)}
        emptyMessage="No users match these filters"
        report={{ title: 'Users', subtitle: `Page ${list.page} of ${Math.max(1, Math.ceil(list.total / list.pageSize))}, ${list.total} users` }}
      />
      <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} />
    </section>
  );
}
