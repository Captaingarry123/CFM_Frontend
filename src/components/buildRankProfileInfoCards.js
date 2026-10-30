const dash = (value) => String(value ?? '').trim() || '—'

const formatDate = (value, withTime = false) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return withTime ? date.toLocaleString() : date.toLocaleDateString()
}

export function rankProfileSubtitle(portalName, division) {
  const portal = String(portalName || 'portal').trim()
  const extra = String(division || '').trim()
  return extra
    ? `Your account on the ${portal} portal · ${extra}`
    : `Your account on the ${portal} portal`
}

export function buildRankProfileInfoCards({
  user,
  displayName,
  displayRole,
  portalName,
  loginRole,
  accessLevel,
  departmentDefault,
  companyFallback,
} = {}) {
  const name = displayName || user?.staffName || user?.fullName || user?.contactPerson || portalName || '—'
  const role = displayRole || user?.staffDesignation || user?.designation || portalName || '—'

  return [
    { icon: 'fa-solid fa-user', label: 'Full name', value: name },
    { icon: 'fa-solid fa-id-badge', label: 'Staff ID', value: dash(user?.staffId || user?.employeeId || user?.username || user?.loginName) },
    { icon: 'fa-solid fa-envelope', label: 'Email', value: dash(user?.email) },
    { icon: 'fa-solid fa-phone', label: 'Phone', value: dash(user?.phone || user?.phoneNumber || user?.mobile) },
    { icon: 'fa-solid fa-building', label: 'Company', value: dash(user?.companyName || user?.company?.name || companyFallback) },
    { icon: 'fa-solid fa-sitemap', label: 'Department', value: dash(user?.departmentCategory || user?.department || departmentDefault) },
    { icon: 'fa-solid fa-user-shield', label: 'Designation', value: role },
    { icon: 'fa-solid fa-right-to-bracket', label: 'Login role', value: dash(user?.loginRole || loginRole) },
    { icon: 'fa-solid fa-layer-group', label: 'Access level', value: dash(accessLevel) },
    { icon: 'fa-solid fa-shield-halved', label: 'Portal', value: dash(portalName) },
    { icon: 'fa-solid fa-calendar-plus', label: 'Member since', value: formatDate(user?.createdAt) },
    { icon: 'fa-solid fa-clock', label: 'Last login', value: formatDate(user?.lastLogin, true) },
  ]
}
