import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Building2, Users, Ship, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../utils/api';
import { subscribeToAdminClientStaffLiveRefresh } from '../services/socket';
import { AddModal, EditModal, ViewModal, DeleteModal } from '../components/common';
import StaffOnboardingFields from '../components/StaffOnboardingFields';
import { isPasswordCompliant, PASSWORD_POLICY_DESCRIPTION } from '../utils/passwordPolicy';
import { TECHNICAL_LOGIN_CARD_LABELS, isAllVesselTechnicalDesignation } from '../constants/technicalRoleLogins';
import './AdminClientDetails.css';

const defaultVesselFormState = {
  fleet: '',
  name: '',
  imo: '',
  mmsi: '',
  callSign: '',
  flagState: '',
  portOfRegistry: '',
  vesselType: '',
  classSociety: '',
  yearBuilt: '',
  placeBuilt: '',
  registeredOwner: '',
  loginUserId: '',
  password: '',
  status: 'Active'
};

const deptLabel = (cat) => {
  if (cat === 'HR_Crewing') return 'HR / Crewing';
  if (cat === 'Technical') return 'Operational / Technical';
  if (cat === 'Finance') return 'Finance';
  if (cat === 'Administration') return 'QHSE Department';
  if (cat === 'Warehouse') return 'Warehouse';
  if (cat === 'Purchasing') return 'Purchasing Dept';
  return '—';
};

const HR_CREWING_LOGIN_CARDS = [
  'MD / Director Login',
  'Fleet Director Login',
  'HR Director Login',
  'Crewing Manager Login',
  'Crew Supt. Login',
  'Crewing Officer Login',
  'Crewing Asst Login'
];

const TECHNICAL_LOGIN_CARDS = TECHNICAL_LOGIN_CARD_LABELS;

const QHSE_LOGIN_CARDS = [
  'DPA Login',
  'Safety Manager Login',
  'Safety Superintendent Login',
  'Fleet Safety Officer Login',
  'Safety Assistant Login',
  'QHSE Manager Login',
  'Vetting Coordinator Login',
  'PSC Coordinator Login',
  'Environment Compliance Officer Login'
];

const normalizeText = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/\./g, '')
    .replace(/\s+/g, ' ')
    .trim();

const normalizeHrRoleLabel = (roleLabel) => normalizeText(String(roleLabel || '').replace(/\s+login$/i, ''));

const matchesHrRoleDesignation = (designation, roleLabel) => {
  const roleKey = normalizeHrRoleLabel(roleLabel);
  const designationKey = normalizeText(designation);
  if (!roleKey || !designationKey) return false;
  return designationKey === roleKey || designationKey.includes(roleKey) || roleKey.includes(designationKey);
};

const normalizeTechnicalRoleLabel = (roleLabel) =>
  normalizeText(String(roleLabel || '').replace(/\s+portal$/i, ''));

const matchesTechnicalRoleDesignation = (designation, roleLabel) => {
  const roleKey = normalizeTechnicalRoleLabel(roleLabel);
  const designationKey = normalizeText(designation);
  if (!roleKey || !designationKey) return false;
  return designationKey === roleKey || designationKey.includes(roleKey) || roleKey.includes(designationKey);
};

const normalizeQhseRoleLabel = (roleLabel) => normalizeText(String(roleLabel || '').replace(/\s+login$/i, ''));

const matchesQhseRoleDesignation = (designation, roleLabel) => {
  const roleKey = normalizeQhseRoleLabel(roleLabel);
  const designationKey = normalizeText(designation);
  if (!roleKey || !designationKey) return false;
  if (roleKey === 'dpa') {
    return designationKey === 'dpa' || designationKey.includes('designated person ashore');
  }
  if (roleKey.includes('safety superintendent') || roleKey.includes('safety supt')) {
    return designationKey.includes('safety') && (designationKey.includes('supt') || designationKey.includes('superintendent'));
  }
  if (roleKey.includes('safety assistant') || roleKey.includes('safety asst')) {
    return designationKey.includes('safety') && (designationKey.includes('asst') || designationKey.includes('assistant'));
  }
  if (roleKey.includes('fleet safety officer')) {
    return designationKey.includes('safety') && designationKey.includes('officer');
  }
  if (roleKey.includes('environment compliance officer')) {
    return (
      designationKey.includes('environment') ||
      designationKey.includes('environmental') ||
      designationKey.includes('compliance') ||
      designationKey.includes('eco')
    );
  }
  if (roleKey.includes('psc coordinator')) {
    return designationKey.includes('psc') || designationKey.includes('port state control');
  }
  if (roleKey.includes('vetting coordinator')) {
    return designationKey.includes('vetting');
  }
  return designationKey === roleKey || designationKey.includes(roleKey) || roleKey.includes(designationKey);
};

const fmtDate = (v) => {
  if (!v) return '—';
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString();
};

const asText = (v) => {
  if (v === undefined || v === null) return '—';
  if (typeof v === 'object') {
    if (typeof v.name === 'string' && v.name.trim()) return v.name;
    if (typeof v.country === 'string' && v.country.trim()) return v.country;
    if (typeof v._id === 'string' && v._id.trim()) return v._id;
    return '—';
  }
  const s = String(v).trim();
  return s || '—';
};

const assignedVesselCount = (staff) => {
  const rv = staff?.responsibilityVessel;
  if (Array.isArray(rv)) {
    const ids = rv
      .map((v) => {
        if (!v) return null;
        if (typeof v === 'object') return v._id ? String(v._id) : null;
        return String(v);
      })
      .filter(Boolean);
    return new Set(ids).size;
  }
  if (rv) return 1;
  return 0;
};

const assignedVesselNames = (staff) => {
  const rv = staff?.responsibilityVessel;
  if (Array.isArray(rv)) {
    return rv
      .map((v) => (typeof v === 'object' ? v?.name : null))
      .filter(Boolean);
  }
  if (rv && typeof rv === 'object' && rv.name) return [rv.name];
  return [];
};

export default function AdminClientDetails() {
  const navigate = useNavigate();
  const { clientId } = useParams();

  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState(null);
  const [staff, setStaff] = useState([]);
  const [fleets, setFleets] = useState([]);
  const [clientVessels, setClientVessels] = useState([]);
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [showStaffEditModal, setShowStaffEditModal] = useState(false);
  const [showStaffDeleteModal, setShowStaffDeleteModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showVesselViewModal, setShowVesselViewModal] = useState(false);
  const [showVesselCreateModal, setShowVesselCreateModal] = useState(false);
  const [showVesselEditModal, setShowVesselEditModal] = useState(false);
  const [showVesselDeleteModal, setShowVesselDeleteModal] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState('');
  const [selectedHrLoginRole, setSelectedHrLoginRole] = useState('');
  const [selectedTechnicalLoginRole, setSelectedTechnicalLoginRole] = useState('');
  const [selectedQhseLoginRole, setSelectedQhseLoginRole] = useState('');
  const [selectedStaffForView, setSelectedStaffForView] = useState(null);
  const [showStaffViewModal, setShowStaffViewModal] = useState(false);
  const [selectedStaffForEdit, setSelectedStaffForEdit] = useState(null);
  const [selectedStaffForDelete, setSelectedStaffForDelete] = useState(null);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [isDeletingVessel, setIsDeletingVessel] = useState(false);
  const [vesselEditForm, setVesselEditForm] = useState({ ...defaultVesselFormState });
  const [vesselCreateForm, setVesselCreateForm] = useState({ ...defaultVesselFormState });
  const [staffForm, setStaffForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    designation: '',
    department: '',
    departmentCategory: '',
    responsibilityVessel: [],
    employeeId: '',
    directSupervisor: '',
    supervisorEmail: '',
    dateOfRequest: '',
    expectedGoLiveDate: '',
    temporaryPasswordSetBy: '',
    passwordCommunicatedVia: '',
    accountStatusKind: 'active',
    loginValidityFrom: '',
    loginValidityTo: '',
    mustChangePassword: false
  });
  const [staffEditForm, setStaffEditForm] = useState({ ...staffForm, password: '' });

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      if (!clientId) return;
      setLoading(true);
      try {
        const [clientRes, staffRes, fleetRes, vesselsRes] = await Promise.all([
          api.get(`/admin/clients/${clientId}`),
          api.get(`/admin/clients/${clientId}/staff`),
          api.get(`/admin/fleets?clientId=${clientId}`),
          api.get(`/admin/vessels?clientId=${clientId}`)
        ]);

        const fleetList = Array.isArray(fleetRes.data?.fleets) ? fleetRes.data.fleets : [];
        const fleetsWithVessels = await Promise.all(
          fleetList.map(async (f) => {
            try {
              const vr = await api.get(`/admin/vessels?fleetId=${f._id}`);
              return { ...f, vessels: vr.data?.vessels || [] };
            } catch {
              return { ...f, vessels: [] };
            }
          })
        );

        if (!mounted) return;
        setClient(clientRes.data || null);
        setStaff(staffRes.data?.staff || []);
        setFleets(fleetsWithVessels);
        setClientVessels(Array.isArray(vesselsRes.data?.vessels) ? vesselsRes.data.vessels : []);
      } catch (e) {
        console.error('Failed loading client details page:', e);
        toast.error('Failed to load client details');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    void load();
    return () => {
      mounted = false;
    };
  }, [clientId]);

  const grouped = useMemo(() => {
    const g = {
      HR_Crewing: [],
      Technical: [],
      Finance: [],
      Administration: [],
      Warehouse: [],
      Purchasing: []
    };
    staff.forEach((s) => {
      const cat = s.departmentCategory || '';
      if (g[cat]) g[cat].push(s);
    });
    return g;
  }, [staff]);

  const flattenClientVessels = () => {
    const byId = new Map();

    fleets.forEach((f) => {
      const vesselsInFleet = Array.isArray(f.vessels) ? f.vessels : [];
      vesselsInFleet.forEach((v) => {
        const id = String(v?._id || '');
        if (!id) return;
        byId.set(id, {
          ...v,
          fleetName: f.country || f.name || 'Fleet',
          fleetId: f._id
        });
      });
    });

    // Ensure vessels created for this client (including no-fleet vessels) are shown.
    (Array.isArray(clientVessels) ? clientVessels : []).forEach((v) => {
      const id = String(v?._id || '');
      if (!id) return;
      if (byId.has(id)) return;
      byId.set(id, {
        ...v,
        fleetName: v?.fleet?.country || v?.fleet?.name || '',
        fleetId: v?.fleet?._id || v?.fleet || ''
      });
    });

    return Array.from(byId.values());
  };

  const refreshClientVessels = useCallback(async () => {
    if (!clientId) return;
    const [vesselsRes, fleetRes] = await Promise.all([
      api.get(`/admin/vessels?clientId=${clientId}`),
      api.get(`/admin/fleets?clientId=${clientId}`)
    ]);
    setClientVessels(Array.isArray(vesselsRes.data?.vessels) ? vesselsRes.data.vessels : []);
    const fleetList = Array.isArray(fleetRes.data?.fleets) ? fleetRes.data.fleets : [];
    const fleetsWithVessels = await Promise.all(
      fleetList.map(async (f) => {
        try {
          const vr = await api.get(`/admin/vessels?fleetId=${f._id}`);
          return { ...f, vessels: vr.data?.vessels || [] };
        } catch {
          return { ...f, vessels: [] };
        }
      })
    );
    setFleets(fleetsWithVessels);
  }, [clientId]);

  const reloadStaffList = useCallback(async () => {
    if (!clientId) return;
    try {
      const staffRes = await api.get(`/admin/clients/${clientId}/staff`);
      setStaff(staffRes.data?.staff || []);
    } catch (e) {
      console.error('[AdminClientDetails] live staff reload failed', e);
    }
  }, [clientId]);

  useEffect(() => {
    const unsub = subscribeToAdminClientStaffLiveRefresh(clientId, () => {
      void reloadStaffList();
      void refreshClientVessels();
    });
    return unsub;
  }, [clientId, reloadStaffList, refreshClientVessels]);

  const handleOpenViewVessel = (vessel) => {
    setSelectedVessel(vessel);
    setShowVesselViewModal(true);
  };

  const handleOpenEditVessel = (vessel) => {
    setSelectedVessel(vessel);
    setVesselEditForm({
      ...defaultVesselFormState,
      fleet: vessel?.fleet?.country || vessel?.fleet?.name || '',
      name: vessel?.name || '',
      imo: vessel?.imo || '',
      mmsi: vessel?.mmsi || '',
      callSign: vessel?.callSign || '',
      flagState: vessel?.flagState || '',
      portOfRegistry: vessel?.portOfRegistry || '',
      vesselType: vessel?.vesselType || '',
      classSociety: vessel?.classSociety || '',
      yearBuilt: vessel?.yearBuilt != null ? String(vessel.yearBuilt) : '',
      placeBuilt: vessel?.placeBuilt || '',
      registeredOwner: vessel?.registeredOwner || '',
      loginUserId: vessel?.loginUserId || '',
      password: '',
      status: vessel?.status || 'Active'
    });
    setShowVesselEditModal(true);
  };

  const handleOpenCreateVessel = () => {
    setVesselCreateForm({ ...defaultVesselFormState });
    setShowVesselCreateModal(true);
  };

  const resolveFleetId = async (fleetName) => {
    const name = (fleetName || '').trim();
    if (!name) return '';
    const existing = fleets.find((f) => {
      const n = (f.country || f.name || '').toLowerCase();
      return n === name.toLowerCase();
    });
    if (existing?._id) return existing._id;
    const fr = await api.post('/admin/fleets', { country: name, clientId });
    return fr.data?.fleet?._id || '';
  };

  const handleCreateVessel = async () => {
    if (!vesselCreateForm.name.trim()) {
      toast.error('Vessel name is required');
      return;
    }
    try {
      const fleetId = await resolveFleetId(vesselCreateForm.fleet);
      const payload = {
        name: vesselCreateForm.name.trim(),
        mmsi: vesselCreateForm.mmsi || '',
        imo: vesselCreateForm.imo || '',
        vesselType: vesselCreateForm.vesselType || '',
        status: vesselCreateForm.status || 'Active',
        callSign: vesselCreateForm.callSign || '',
        flagState: vesselCreateForm.flagState || '',
        portOfRegistry: vesselCreateForm.portOfRegistry || '',
        classSociety: vesselCreateForm.classSociety || '',
        placeBuilt: vesselCreateForm.placeBuilt || '',
        registeredOwner: vesselCreateForm.registeredOwner || '',
        loginUserId: vesselCreateForm.loginUserId || '',
        clientId
      };
      if (vesselCreateForm.yearBuilt && String(vesselCreateForm.yearBuilt).trim() !== '') {
        const y = parseInt(vesselCreateForm.yearBuilt, 10);
        if (!Number.isNaN(y)) payload.yearBuilt = y;
      }
      if (vesselCreateForm.password && vesselCreateForm.password.trim()) {
        payload.password = vesselCreateForm.password.trim();
      }
      if (fleetId) payload.fleetId = fleetId;

      await api.post('/admin/vessels', payload);
      toast.success('Vessel created successfully');
      setShowVesselCreateModal(false);
      await refreshClientVessels();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create vessel');
    }
  };

  const handleUpdateVessel = async () => {
    if (!selectedVessel?._id) return;
    if (!vesselEditForm.name.trim()) {
      toast.error('Vessel name is required');
      return;
    }
    try {
      const fleetId = await resolveFleetId(vesselEditForm.fleet);
      const payload = {
        name: vesselEditForm.name.trim(),
        imo: vesselEditForm.imo || '',
        mmsi: vesselEditForm.mmsi || '',
        callSign: vesselEditForm.callSign || '',
        flagState: vesselEditForm.flagState || '',
        portOfRegistry: vesselEditForm.portOfRegistry || '',
        vesselType: vesselEditForm.vesselType || '',
        classSociety: vesselEditForm.classSociety || '',
        placeBuilt: vesselEditForm.placeBuilt || '',
        registeredOwner: vesselEditForm.registeredOwner || '',
        loginUserId: vesselEditForm.loginUserId || '',
        yearBuilt: vesselEditForm.yearBuilt ? parseInt(vesselEditForm.yearBuilt, 10) : null,
        status: vesselEditForm.status
      };
      if (fleetId) payload.fleetId = fleetId;
      if (vesselEditForm.password && vesselEditForm.password.trim()) {
        payload.password = vesselEditForm.password.trim();
      }
      await api.patch(`/admin/vessels/${selectedVessel._id}`, payload);
      toast.success('Vessel updated successfully');
      setShowVesselEditModal(false);
      setSelectedVessel(null);
      await refreshClientVessels();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update vessel');
    }
  };

  const handleOpenDeleteVessel = (vessel) => {
    setSelectedVessel(vessel);
    setShowVesselDeleteModal(true);
  };

  const handleDeleteVessel = async () => {
    if (!selectedVessel?._id) return;
    try {
      setIsDeletingVessel(true);
      await api.delete(`/admin/vessels/${selectedVessel._id}`);
      toast.success('Vessel deleted successfully');
      setShowVesselDeleteModal(false);
      setSelectedVessel(null);
      await refreshClientVessels();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete vessel');
    } finally {
      setIsDeletingVessel(false);
    }
  };

  const openAddStaff = (departmentCategory = '', designation = '') => {
    const allVesselIds = flattenClientVessels()
      .map((v) => String(v._id))
      .filter(Boolean);
    const assignAllVessels =
      departmentCategory === 'Technical' && isAllVesselTechnicalDesignation(designation);

    setStaffForm({
      fullName: '',
      email: '',
      password: '',
      phone: '',
      designation,
      department:
        departmentCategory === 'HR_Crewing'
          ? 'HR / Crewing'
          : departmentCategory === 'Technical'
          ? 'Operational / Technical'
          : '',
      departmentCategory,
      responsibilityVessel: assignAllVessels ? allVesselIds : [],
      employeeId: '',
      directSupervisor: '',
      supervisorEmail: '',
      dateOfRequest: '',
      expectedGoLiveDate: '',
      temporaryPasswordSetBy: '',
      passwordCommunicatedVia: '',
      accountStatusKind: 'active',
      accountAccessPreset: 'active',
      loginValidityFrom: '',
      loginValidityTo: '',
      mustChangePassword: false
    });
    setShowPassword(false);
    setShowStaffModal(true);
  };

  const getHrRoleMemberCount = (roleLabel) => {
    return (grouped.HR_Crewing || []).filter((member) => matchesHrRoleDesignation(member?.designation, roleLabel)).length;
  };

  const selectedHrRoleMembers = useMemo(
    () => (grouped.HR_Crewing || []).filter((member) => matchesHrRoleDesignation(member?.designation, selectedHrLoginRole)),
    [grouped.HR_Crewing, selectedHrLoginRole]
  );

  const getTechnicalRoleMemberCount = (roleLabel) => {
    return (grouped.Technical || []).filter((member) => matchesTechnicalRoleDesignation(member?.designation, roleLabel)).length;
  };

  const selectedTechnicalRoleMembers = useMemo(
    () =>
      (grouped.Technical || []).filter((member) =>
        matchesTechnicalRoleDesignation(member?.designation, selectedTechnicalLoginRole)
      ),
    [grouped.Technical, selectedTechnicalLoginRole]
  );

  const getQhseRoleMemberCount = (roleLabel) => {
    return (grouped.Administration || []).filter((member) => matchesQhseRoleDesignation(member?.designation, roleLabel)).length;
  };

  const selectedQhseRoleMembers = useMemo(
    () =>
      (grouped.Administration || []).filter((member) =>
        matchesQhseRoleDesignation(member?.designation, selectedQhseLoginRole)
      ),
    [grouped.Administration, selectedQhseLoginRole]
  );

  const handleCreateStaff = async () => {
    if (!client?._id) return;

    // Basic Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!staffForm.fullName.trim()) {
      toast.error('Please enter full name.');
      return;
    }
    if (!staffForm.email.trim() || !emailRegex.test(staffForm.email.trim())) {
      toast.error('Please enter a valid official email address.');
      return;
    }
    if (staffForm.supervisorEmail.trim() && !emailRegex.test(staffForm.supervisorEmail.trim())) {
      toast.error('Please enter a valid supervisor email address.');
      return;
    }
    if (!staffForm.phone.trim() || staffForm.phone.trim().length < 7) {
      toast.error('Please enter a valid phone number (at least 7 digits).');
      return;
    }
    if (!staffForm.designation.trim()) {
      toast.error('Please enter designation.');
      return;
    }

    if (!staffForm.departmentCategory) {
      toast.error('Please select a department portal.');
      return;
    }
    if ((staffForm.accountAccessPreset || 'active') === 'active' && !staffForm.loginValidityTo) {
      toast.error('For Active access, please set "Login Validity To". For no expiry, select "Lifetime access".');
      return;
    }
    if (!isPasswordCompliant(staffForm.password)) {
      toast.error(PASSWORD_POLICY_DESCRIPTION);
      return;
    }
    const payload = {
      fullName: staffForm.fullName.trim(),
      email: staffForm.email.trim(),
      password: staffForm.password,
      phone: staffForm.phone.trim(),
      designation: staffForm.designation.trim(),
      department: (staffForm.department || '').trim(),
      departmentCategory: staffForm.departmentCategory,
      responsibilityVessel: Array.isArray(staffForm.responsibilityVessel) ? staffForm.responsibilityVessel : [],
      employeeId: (staffForm.employeeId || '').trim(),
      directSupervisor: (staffForm.directSupervisor || '').trim(),
      supervisorEmail: (staffForm.supervisorEmail || '').trim(),
      temporaryPasswordSetBy: (staffForm.temporaryPasswordSetBy || '').trim(),
      passwordCommunicatedVia: (staffForm.passwordCommunicatedVia || '').trim(),
      accountStatusKind: staffForm.accountStatusKind || 'active',
      loginType: 'standard',
      mustChangePassword: !!staffForm.mustChangePassword
    };
    if (staffForm.dateOfRequest) payload.dateOfRequest = staffForm.dateOfRequest;
    if (staffForm.expectedGoLiveDate) payload.expectedGoLiveDate = staffForm.expectedGoLiveDate;
    if (staffForm.loginValidityFrom) payload.loginValidityFrom = staffForm.loginValidityFrom;
    if (staffForm.loginValidityTo) payload.loginValidityTo = staffForm.loginValidityTo;

    try {
      await api.post(`/admin/clients/${client._id}/staff`, payload);
      const staffRes = await api.get(`/admin/clients/${client._id}/staff`);
      setStaff(staffRes.data?.staff || []);
      toast.success('Staff created successfully');
      setShowStaffModal(false);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to create staff';
      toast.error(msg);
    }
  };

  const openEditStaff = (s) => {
    if (!s?._id) return;
    const rv = Array.isArray(s.responsibilityVessel)
      ? s.responsibilityVessel.map((v) => (typeof v === 'object' ? String(v?._id || '') : String(v || ''))).filter(Boolean)
      : [];
    setSelectedStaffForEdit(s);
    setStaffEditForm({
      fullName: s.fullName || '',
      email: s.email || '',
      password: '',
      phone: s.phone || '',
      designation: s.designation || '',
      department: s.department || '',
      departmentCategory: s.departmentCategory || activeDepartment || '',
      responsibilityVessel: rv,
      employeeId: s.employeeId || '',
      directSupervisor: s.directSupervisor || '',
      supervisorEmail: s.supervisorEmail || '',
      dateOfRequest: s.dateOfRequest ? String(s.dateOfRequest).slice(0, 10) : '',
      expectedGoLiveDate: s.expectedGoLiveDate ? String(s.expectedGoLiveDate).slice(0, 10) : '',
      temporaryPasswordSetBy: s.temporaryPasswordSetBy || '',
      passwordCommunicatedVia: s.passwordCommunicatedVia || '',
      accountStatusKind: s.accountStatusKind || (s.isActive ? 'active' : 'inactive_pending'),
      accountAccessPreset: s.loginValidityTo ? 'active' : 'lifetime',
      loginValidityFrom: s.loginValidityFrom ? String(s.loginValidityFrom).slice(0, 10) : '',
      loginValidityTo: s.loginValidityTo ? String(s.loginValidityTo).slice(0, 10) : '',
      mustChangePassword: !!s.mustChangePassword
    });
    setShowPassword(false);
    setShowStaffEditModal(true);
  };

  const handleUpdateStaff = async () => {
    if (!client?._id || !selectedStaffForEdit?._id) return;

    // Basic Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!staffEditForm.fullName.trim()) {
      toast.error('Please enter full name.');
      return;
    }
    if (!staffEditForm.email.trim() || !emailRegex.test(staffEditForm.email.trim())) {
      toast.error('Please enter a valid official email address.');
      return;
    }
    if (staffEditForm.supervisorEmail.trim() && !emailRegex.test(staffEditForm.supervisorEmail.trim())) {
      toast.error('Please enter a valid supervisor email address.');
      return;
    }
    if (!staffEditForm.phone.trim() || staffEditForm.phone.trim().length < 7) {
      toast.error('Please enter a valid phone number (at least 7 digits).');
      return;
    }
    if (!staffEditForm.designation.trim()) {
      toast.error('Please enter designation.');
      return;
    }

    if ((staffEditForm.accountAccessPreset || 'active') === 'active' && !staffEditForm.loginValidityTo) {
      toast.error('For Active access, please set "Login Validity To". For no expiry, select "Lifetime access".');
      return;
    }
    const payload = {
      fullName: staffEditForm.fullName.trim(),
      email: staffEditForm.email.trim(),
      phone: staffEditForm.phone.trim(),
      designation: staffEditForm.designation.trim(),
      department: (staffEditForm.department || '').trim(),
      departmentCategory: staffEditForm.departmentCategory || '',
      responsibilityVessel: Array.isArray(staffEditForm.responsibilityVessel) ? staffEditForm.responsibilityVessel : [],
      employeeId: (staffEditForm.employeeId || '').trim(),
      directSupervisor: (staffEditForm.directSupervisor || '').trim(),
      supervisorEmail: (staffEditForm.supervisorEmail || '').trim(),
      temporaryPasswordSetBy: (staffEditForm.temporaryPasswordSetBy || '').trim(),
      passwordCommunicatedVia: (staffEditForm.passwordCommunicatedVia || '').trim(),
      accountStatusKind: staffEditForm.accountStatusKind || 'active',
      loginType: 'standard',
      mustChangePassword: !!staffEditForm.mustChangePassword
    };
    if (staffEditForm.password && staffEditForm.password.trim()) {
      if (!isPasswordCompliant(staffEditForm.password)) {
        toast.error(PASSWORD_POLICY_DESCRIPTION);
        return;
      }
      payload.password = staffEditForm.password;
    }
    if (staffEditForm.dateOfRequest) payload.dateOfRequest = staffEditForm.dateOfRequest;
    if (staffEditForm.expectedGoLiveDate) payload.expectedGoLiveDate = staffEditForm.expectedGoLiveDate;
    if (staffEditForm.loginValidityFrom) payload.loginValidityFrom = staffEditForm.loginValidityFrom;
    if (staffEditForm.loginValidityTo) payload.loginValidityTo = staffEditForm.loginValidityTo;

    try {
      await api.put(`/admin/clients/${client._id}/staff/${selectedStaffForEdit._id}`, payload);
      const staffRes = await api.get(`/admin/clients/${client._id}/staff`);
      setStaff(staffRes.data?.staff || []);
      toast.success('Staff updated successfully');
      setShowStaffEditModal(false);
      setSelectedStaffForEdit(null);
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.errors?.[0]?.msg || 'Failed to update staff';
      toast.error(msg);
    }
  };

  const openDeleteStaff = (s) => {
    if (!s?._id) return;
    setSelectedStaffForDelete(s);
    setShowStaffDeleteModal(true);
  };

  const handleDeleteStaff = async () => {
    if (!client?._id || !selectedStaffForDelete?._id) return;
    try {
      await api.delete(`/admin/clients/${client._id}/staff/${selectedStaffForDelete._id}`);
      const staffRes = await api.get(`/admin/clients/${client._id}/staff`);
      setStaff(staffRes.data?.staff || []);
      toast.success('Staff deleted successfully');
      setShowStaffDeleteModal(false);
      setSelectedStaffForDelete(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete staff');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-4">
        <button
          type="button"
          onClick={() => navigate('/admin/clients')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Client Management
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
          {loading ? (
            <p className="text-sm text-slate-500">Loading client details...</p>
          ) : (
            <>
              <div className="flex flex-wrap gap-3 items-center justify-between mb-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{client?.companyName || 'Client'}</h1>
                  <p className="text-sm text-slate-600 mt-1">All information for selected client</p>
                </div>
                <div className="flex gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 text-sm font-semibold">
                    <Users className="h-4 w-4" /> {staff.length} Staff
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-semibold">
                    <Ship className="h-4 w-4" /> {fleets.reduce((n, f) => n + (f.vessels?.length || 0), 0)} Vessels
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">Contact Person</div>
                  <div className="text-sm font-semibold text-slate-900">{client?.contactPerson || '—'}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">Email</div>
                  <div className="text-sm font-semibold text-slate-900">{client?.email || '—'}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">Phone</div>
                  <div className="text-sm font-semibold text-slate-900">{client?.phone || '—'}</div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-xs text-slate-500">Industry</div>
                  <div className="text-sm font-semibold text-slate-900">{client?.industry || '—'}</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Ship className="h-4 w-4 text-slate-700" />
                  <h2 className="text-lg font-semibold text-slate-900">Fleets &amp; vessels</h2>
                  <span className="text-sm text-slate-500 tabular-nums">{clientVessels.length} vessels</span>
                  <button
                    type="button"
                    onClick={handleOpenCreateVessel}
                    className="ml-auto flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-sm font-semibold hover:bg-emerald-100"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Create vessel
                  </button>
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-white p-3">
                  <div className="text-sm font-semibold text-emerald-900 mb-3">Vessels created for this client</div>
                  {clientVessels.length === 0 ? (
                    <p className="text-sm text-slate-500">No vessels created for this client yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {clientVessels.map((v) => (
                        <div
                          key={v._id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
                        >
                          <div className="min-w-0 text-sm">
                            <span className="font-semibold text-slate-900">{asText(v.name) === '—' ? 'Unnamed vessel' : asText(v.name)}</span>
                            <span className="text-slate-500 ml-2">IMO {asText(v.imo)}</span>
                            <span className="text-slate-500 ml-2">MMSI {asText(v.mmsi)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenViewVessel(v)}
                              className="rounded-md border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                            >
                              View details
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenEditVessel(v)}
                              className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenDeleteVessel(v)}
                              className="rounded-md border border-rose-200 bg-white px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-2 mb-6 pb-4 border-b border-slate-200">
                <div className="mb-3">
                  <h2 className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Departments & vessel map</h2>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="px-4 py-3 bg-[#f1efe8] border-b border-[#5f5e5a]/20 text-center">
                    <div className="text-sm font-medium text-[#444441]">{client.companyName || 'Main client'}</div>
                  </div>
                  <div className="p-4 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-3">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveDepartment('HR_Crewing');
                        setSelectedHrLoginRole('');
                        setSelectedTechnicalLoginRole('');
                        setSelectedQhseLoginRole('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDepartment('HR_Crewing');
                          setSelectedHrLoginRole('');
                          setSelectedTechnicalLoginRole('');
                          setSelectedQhseLoginRole('');
                        }
                      }}
                      className={`rounded-xl border border-[#534ab7]/35 bg-[#eeedfe] p-3 flex flex-col cursor-pointer ${activeDepartment === 'HR_Crewing' ? 'ring-2 ring-[#534ab7]/50' : ''}`}
                    >
                      <div className="mb-2">
                        <div>
                          <div className="text-sm font-medium text-[#3c3489]">HR / Crewing</div>
                          <div className="text-xs text-[#534ab7]">Crewing officers for vessels</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        {null}
                      </div>
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveDepartment('Technical');
                        setSelectedHrLoginRole('');
                        setSelectedTechnicalLoginRole('');
                        setSelectedQhseLoginRole('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDepartment('Technical');
                          setSelectedHrLoginRole('');
                          setSelectedTechnicalLoginRole('');
                          setSelectedQhseLoginRole('');
                        }
                      }}
                      className={`rounded-xl border border-[#993c1d]/35 p-3 flex flex-col cursor-pointer ${activeDepartment === 'Technical' ? 'ring-2 ring-[#993c1d]/50' : ''}`}
                      style={{ background: '#faecE7' }}
                    >
                      <div className="mb-2">
                        <div>
                          <div className="text-sm font-medium text-[#712b13]">Technical</div>
                          <div className="text-xs text-[#993c1d]">Operations / vessel technical</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        {null}
                      </div>
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveDepartment('Finance');
                        setSelectedHrLoginRole('');
                        setSelectedTechnicalLoginRole('');
                        setSelectedQhseLoginRole('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDepartment('Finance');
                          setSelectedHrLoginRole('');
                          setSelectedTechnicalLoginRole('');
                          setSelectedQhseLoginRole('');
                        }
                      }}
                      className={`rounded-xl border border-amber-300/60 bg-amber-50/90 p-3 flex flex-col cursor-pointer ${activeDepartment === 'Finance' ? 'ring-2 ring-amber-400/60' : ''}`}
                    >
                      <div className="mb-2">
                        <div>
                          <div className="text-sm font-medium text-amber-950">Finance</div>
                          <div className="text-xs text-amber-800/90">Accounts & payroll support</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        {null}
                      </div>
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveDepartment('Administration');
                        setSelectedHrLoginRole('');
                        setSelectedTechnicalLoginRole('');
                        setSelectedQhseLoginRole('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDepartment('Administration');
                          setSelectedHrLoginRole('');
                          setSelectedTechnicalLoginRole('');
                          setSelectedQhseLoginRole('');
                        }
                      }}
                      className={`rounded-xl border border-teal-300 bg-teal-50/70 p-3 flex flex-col cursor-pointer ${activeDepartment === 'Administration' ? 'ring-2 ring-teal-500/50' : ''}`}
                    >
                      <div className="mb-2">
                        <div>
                          <div className="text-sm font-medium text-teal-900">QHSE Department</div>
                          <div className="text-xs text-teal-700">Quality, health, safety & environment</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        {null}
                      </div>
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveDepartment('Purchasing');
                        setSelectedHrLoginRole('');
                        setSelectedTechnicalLoginRole('');
                        setSelectedQhseLoginRole('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDepartment('Purchasing');
                          setSelectedHrLoginRole('');
                          setSelectedTechnicalLoginRole('');
                          setSelectedQhseLoginRole('');
                        }
                      }}
                      className={`rounded-xl border border-cyan-300/70 bg-cyan-50/90 p-3 flex flex-col cursor-pointer ${activeDepartment === 'Purchasing' ? 'ring-2 ring-cyan-400/60' : ''}`}
                    >
                      <div className="mb-2">
                        <div>
                          <div className="text-sm font-medium text-cyan-950">Purchasing Dept</div>
                          <div className="text-xs text-cyan-800/90">Procurement & purchasing operations</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        {null}
                      </div>
                    </div>
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveDepartment('Warehouse');
                        setSelectedHrLoginRole('');
                        setSelectedTechnicalLoginRole('');
                        setSelectedQhseLoginRole('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveDepartment('Warehouse');
                          setSelectedHrLoginRole('');
                          setSelectedTechnicalLoginRole('');
                          setSelectedQhseLoginRole('');
                        }
                      }}
                      className={`rounded-xl border border-sky-300/70 bg-sky-50/90 p-3 flex flex-col cursor-pointer ${activeDepartment === 'Warehouse' ? 'ring-2 ring-sky-400/60' : ''}`}
                    >
                      <div className="mb-2">
                        <div>
                          <div className="text-sm font-medium text-sky-950">Warehouse</div>
                          <div className="text-xs text-sky-800/90">Inventory, stores and warehouse operations</div>
                        </div>
                      </div>
                      <div className="flex-1">
                        {null}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {activeDepartment ? (
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-slate-800">
                      {activeDepartment === 'HR_Crewing'
                        ? 'HR / Crewing login cards'
                        : activeDepartment === 'Technical'
                        ? 'Operational / Technical login cards'
                        : activeDepartment === 'Administration'
                        ? 'QHSE Department login cards'
                        : `${deptLabel(activeDepartment)} staff details`}
                    </h3>
                    <span className="text-xs text-slate-500">
                      {(grouped[activeDepartment] || []).length} members
                    </span>
                  </div>

                  {activeDepartment === 'HR_Crewing' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {HR_CREWING_LOGIN_CARDS.map((roleLabel) => {
                          const isClickableRole = true;
                          return (
                            <div
                              key={roleLabel}
                              role={isClickableRole ? 'button' : undefined}
                              tabIndex={isClickableRole ? 0 : -1}
                              onClick={isClickableRole ? () => setSelectedHrLoginRole(roleLabel) : undefined}
                              onKeyDown={isClickableRole ? (e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  setSelectedHrLoginRole(roleLabel);
                                }
                              } : undefined}
                              className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 transition-colors ${selectedHrLoginRole === roleLabel
                                ? 'border-[#4a42b6] bg-[#ece9ff] ring-1 ring-[#534ab7]/35'
                                : 'border-[#534ab7]/25 bg-[#f5f4ff]'
                                } ${isClickableRole ? 'cursor-pointer hover:bg-[#efecff]' : 'cursor-default'}`}
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#312a7e]">{roleLabel}</p>
                                <p className="text-xs text-[#5a54ad] mt-0.5">
                                  {getHrRoleMemberCount(roleLabel)} member{getHrRoleMemberCount(roleLabel) === 1 ? '' : 's'}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isClickableRole) {
                                    openAddStaff('HR_Crewing', roleLabel.replace(/\s+Login$/i, '').trim());
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#3c3489] text-xs font-semibold border border-[#534ab7]/35 hover:bg-[#ece9ff]"
                              >
                                <Plus className="h-3 w-3" />
                                Add
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {selectedHrLoginRole ? (
                        <div className="mt-4 overflow-auto rounded-xl border border-slate-200">
                          <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
                            {selectedHrLoginRole} details ({selectedHrRoleMembers.length})
                          </div>
                          {selectedHrRoleMembers.length === 0 ? (
                            <div className="px-3 py-5 text-sm text-slate-500">
                              No staff added for this login card yet.
                            </div>
                          ) : (
                            <table className="admin-staff-details-table w-full text-sm">
                              <thead className="bg-slate-100 text-slate-700">
                                <tr>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Name</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Designation</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Email</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Assigned vessels</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Count</th>
                                  <th className="text-right px-3 py-2 font-semibold normal-case tracking-normal">Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedHrRoleMembers.map((s) => {
                                  const names = assignedVesselNames(s);
                                  return (
                                    <tr key={s._id} className="border-t border-slate-200 bg-white transition-colors duration-200 hover:bg-slate-50">
                                      <td className="px-3 py-2 text-slate-900 font-medium">{s.fullName || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{s.designation || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{s.email || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{names.length > 0 ? names.join(', ') : '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{assignedVesselCount(s)}</td>
                                      <td className="px-3 py-2 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setSelectedStaffForView(s);
                                              setShowStaffViewModal(true);
                                            }}
                                            className="rounded-md border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                                          >
                                            View
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openEditStaff(s)}
                                            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                                          >
                                            Edit
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openDeleteStaff(s)}
                                            className="rounded-md border border-rose-200 bg-white px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                                          >
                                            Delete
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          )}
                        </div>
                      ) : null}
                    </>
                  ) : activeDepartment === 'Technical' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {TECHNICAL_LOGIN_CARDS.map((roleLabel) => {
                          const isClickableRole = true;
                          return (
                            <div
                              key={roleLabel}
                              role={isClickableRole ? 'button' : undefined}
                              tabIndex={isClickableRole ? 0 : -1}
                              onClick={isClickableRole ? () => setSelectedTechnicalLoginRole(roleLabel) : undefined}
                              onKeyDown={
                                isClickableRole
                                  ? (e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedTechnicalLoginRole(roleLabel);
                                      }
                                    }
                                  : undefined
                              }
                              className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 transition-colors ${
                                selectedTechnicalLoginRole === roleLabel
                                  ? 'border-[#993c1d] bg-[#faecE7] ring-1 ring-[#993c1d]/35'
                                  : 'border-[#993c1d]/25 bg-[#fdf5f2]'
                              } ${isClickableRole ? 'cursor-pointer hover:bg-[#faecE7]' : 'cursor-default'}`}
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#712b13]">{roleLabel}</p>
                                <p className="text-xs text-[#993c1d] mt-0.5">
                                  {getTechnicalRoleMemberCount(roleLabel)} member
                                  {getTechnicalRoleMemberCount(roleLabel) === 1 ? '' : 's'}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isClickableRole) {
                                    openAddStaff('Technical', roleLabel.replace(/\s+Portal$/i, '').trim());
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#712b13] text-xs font-semibold border border-[#993c1d]/35 hover:bg-[#faecE7]"
                              >
                                <Plus className="h-3 w-3" />
                                Add
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {selectedTechnicalLoginRole ? (
                        <div className="mt-4 overflow-auto rounded-xl border border-slate-200">
                          <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
                            {selectedTechnicalLoginRole} details ({selectedTechnicalRoleMembers.length})
                          </div>
                          {selectedTechnicalRoleMembers.length === 0 ? (
                            <div className="px-3 py-5 text-sm text-slate-500">
                              No staff added for this login card yet.
                            </div>
                          ) : (
                            <table className="admin-staff-details-table w-full text-sm">
                              <thead className="bg-slate-100 text-slate-700">
                                <tr>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Name</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Designation</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Email</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Assigned vessels</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Count</th>
                                  <th className="text-right px-3 py-2 font-semibold normal-case tracking-normal">Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedTechnicalRoleMembers.map((s) => {
                                  const names = assignedVesselNames(s);
                                  return (
                                    <tr key={s._id} className="border-t border-slate-200 bg-white transition-colors duration-200 hover:bg-slate-50">
                                      <td className="px-3 py-2 text-slate-900 font-medium">{s.fullName || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{s.designation || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{s.email || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{names.length > 0 ? names.join(', ') : '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{assignedVesselCount(s)}</td>
                                      <td className="px-3 py-2 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setSelectedStaffForView(s);
                                              setShowStaffViewModal(true);
                                            }}
                                            className="rounded-md border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                                          >
                                            View
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openEditStaff(s)}
                                            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                                          >
                                            Edit
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openDeleteStaff(s)}
                                            className="rounded-md border border-rose-200 bg-white px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                                          >
                                            Delete
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          )}
                        </div>
                      ) : null}
                    </>
                  ) : activeDepartment === 'Administration' ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {QHSE_LOGIN_CARDS.map((roleLabel) => {
                          const isClickableRole = true;
                          return (
                            <div
                              key={roleLabel}
                              role={isClickableRole ? 'button' : undefined}
                              tabIndex={isClickableRole ? 0 : -1}
                              onClick={isClickableRole ? () => setSelectedQhseLoginRole(roleLabel) : undefined}
                              onKeyDown={
                                isClickableRole
                                  ? (e) => {
                                      if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setSelectedQhseLoginRole(roleLabel);
                                      }
                                    }
                                  : undefined
                              }
                              className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 transition-colors ${
                                selectedQhseLoginRole === roleLabel
                                  ? 'border-[#0f766e] bg-[#ccfbf1] ring-1 ring-[#0f766e]/35'
                                  : 'border-[#0f766e]/25 bg-[#f0fdfa]'
                              } ${isClickableRole ? 'cursor-pointer hover:bg-[#ccfbf1]' : 'cursor-default'}`}
                            >
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#115e59]">{roleLabel}</p>
                                <p className="text-xs text-[#0f766e] mt-0.5">
                                  {getQhseRoleMemberCount(roleLabel)} member
                                  {getQhseRoleMemberCount(roleLabel) === 1 ? '' : 's'}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isClickableRole) {
                                    openAddStaff('Administration', roleLabel.replace(/\s+Login$/i, '').trim());
                                  }
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white text-[#115e59] text-xs font-semibold border border-[#0f766e]/35 hover:bg-[#ccfbf1]"
                              >
                                <Plus className="h-3 w-3" />
                                Add
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {selectedQhseLoginRole ? (
                        <div className="mt-4 overflow-auto rounded-xl border border-slate-200">
                          <div className="px-3 py-2 border-b border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
                            {selectedQhseLoginRole} details ({selectedQhseRoleMembers.length})
                          </div>
                          {selectedQhseRoleMembers.length === 0 ? (
                            <div className="px-3 py-5 text-sm text-slate-500">
                              No staff added for this login card yet.
                            </div>
                          ) : (
                            <table className="admin-staff-details-table w-full text-sm">
                              <thead className="bg-slate-100 text-slate-700">
                                <tr>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Name</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Designation</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Email</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Assigned vessels</th>
                                  <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Count</th>
                                  <th className="text-right px-3 py-2 font-semibold normal-case tracking-normal">Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedQhseRoleMembers.map((s) => {
                                  const names = assignedVesselNames(s);
                                  return (
                                    <tr key={s._id} className="border-t border-slate-200 bg-white transition-colors duration-200 hover:bg-slate-50">
                                      <td className="px-3 py-2 text-slate-900 font-medium">{s.fullName || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{s.designation || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{s.email || '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{names.length > 0 ? names.join(', ') : '—'}</td>
                                      <td className="px-3 py-2 text-slate-700">{assignedVesselCount(s)}</td>
                                      <td className="px-3 py-2 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                          <button
                                            type="button"
                                            onClick={() => {
                                              setSelectedStaffForView(s);
                                              setShowStaffViewModal(true);
                                            }}
                                            className="rounded-md border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                                          >
                                            View
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openEditStaff(s)}
                                            className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                                          >
                                            Edit
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => openDeleteStaff(s)}
                                            className="rounded-md border border-rose-200 bg-white px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                                          >
                                            Delete
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          )}
                        </div>
                      ) : null}
                    </>
                  ) : (grouped[activeDepartment] || []).length === 0 ? null : (
                    <div className="overflow-auto rounded-xl border border-slate-200">
                      <table className="admin-staff-details-table w-full text-sm">
                        <thead className="bg-slate-100 text-slate-700">
                          <tr>
                            <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Name</th>
                            <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Designation</th>
                            <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Email</th>
                            <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Assigned vessels</th>
                            <th className="text-left px-3 py-2 font-semibold normal-case tracking-normal">Count</th>
                            <th className="text-right px-3 py-2 font-semibold normal-case tracking-normal">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(grouped[activeDepartment] || []).map((s) => {
                            const names = assignedVesselNames(s);
                            return (
                              <tr key={s._id} className="border-t border-slate-200 bg-white transition-colors duration-200 hover:bg-slate-50">
                                <td className="px-3 py-2 text-slate-900 font-medium">{s.fullName || '—'}</td>
                                <td className="px-3 py-2 text-slate-700">{s.designation || '—'}</td>
                                <td className="px-3 py-2 text-slate-700">{s.email || '—'}</td>
                                <td className="px-3 py-2 text-slate-700">{names.length > 0 ? names.join(', ') : '—'}</td>
                                <td className="px-3 py-2 text-slate-700">{assignedVesselCount(s)}</td>
                                <td className="px-3 py-2 text-right">
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedStaffForView(s);
                                        setShowStaffViewModal(true);
                                      }}
                                      className="rounded-md border border-emerald-200 bg-white px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-50"
                                    >
                                      View
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => openEditStaff(s)}
                                      className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                                    >
                                      Edit
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => openDeleteStaff(s)}
                                      className="rounded-md border border-rose-200 bg-white px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ) : null}

              <AddModal
                isOpen={showStaffModal}
                onClose={() => setShowStaffModal(false)}
                onSave={handleCreateStaff}
                title="Add Staff Member"
                size="xl"
                saveLabel="Create Staff"
              >
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold text-gray-900">Client:</span> {client?.companyName}
                  </p>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); handleCreateStaff(); }} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
                  <StaffOnboardingFields
                    staffForm={staffForm}
                    setStaffForm={setStaffForm}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    passwordRequired
                    selectedStaffClient={client || { _id: clientId }}
                    flattenClientVessels={flattenClientVessels}
                  />
                </form>
              </AddModal>

              <EditModal
                isOpen={showStaffEditModal}
                onClose={() => {
                  setShowStaffEditModal(false);
                  setSelectedStaffForEdit(null);
                }}
                onSave={handleUpdateStaff}
                title="Edit Staff Member"
                size="xl"
                saveButtonText="Update Staff"
              >
                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold text-gray-900">Client:</span> {client?.companyName}
                  </p>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); handleUpdateStaff(); }} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
                  <StaffOnboardingFields
                    staffForm={staffEditForm}
                    setStaffForm={setStaffEditForm}
                    showPassword={showPassword}
                    setShowPassword={setShowPassword}
                    passwordRequired={false}
                    selectedStaffClient={client || { _id: clientId }}
                    flattenClientVessels={flattenClientVessels}
                  />
                </form>
              </EditModal>

              <DeleteModal
                isOpen={showStaffDeleteModal}
                onClose={() => {
                  setShowStaffDeleteModal(false);
                  setSelectedStaffForDelete(null);
                }}
                onConfirm={handleDeleteStaff}
                title="Delete Staff"
                itemName={selectedStaffForDelete?.fullName || selectedStaffForDelete?.email || 'Staff'}
                warningMessage="This action cannot be undone."
              />

              <ViewModal
                isOpen={showStaffViewModal}
                onClose={() => {
                  setShowStaffViewModal(false);
                  setSelectedStaffForView(null);
                }}
                title={selectedStaffForView?.fullName ? `${selectedStaffForView.fullName} — view details` : 'Staff details'}
                size="xl"
              >
                <div className="space-y-5 text-sm">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600">
                        Client
                      </span>
                      <span className="font-semibold text-slate-900">{client?.companyName || '—'}</span>
                      <span className="mx-1 text-slate-300">|</span>
                      <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600">
                        Department portal
                      </span>
                      <span className="font-medium text-slate-700">{deptLabel(selectedStaffForView?.departmentCategory)}</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <h4 className="text-base font-bold text-slate-900 mb-4">Staff / Requestor Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Full Name</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.fullName)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Employee ID</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.employeeId)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Department</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.department)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Designation / Role</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.designation)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Direct Supervisor</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.directSupervisor)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Supervisor Email</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.supervisorEmail)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Date of Request</span><span className="text-slate-900 font-semibold">{fmtDate(selectedStaffForView?.dateOfRequest)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Expected Go-Live Date</span><span className="text-slate-900 font-semibold">{fmtDate(selectedStaffForView?.expectedGoLiveDate)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Official Email (for login)</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.email)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Phone</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.phone)}</span></p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <h4 className="text-base font-bold text-slate-900 mb-4">DexCentral Login Credentials Setup</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3">
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Login Type</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.loginType || 'standard')}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Password</span><span className="text-slate-500 italic font-semibold">Not shown</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Temporary Password Set By</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.temporaryPasswordSetBy)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Password Communicated Via</span><span className="text-slate-900 font-semibold">{asText(selectedStaffForView?.passwordCommunicatedVia)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Account Status</span><span className="text-slate-900 font-semibold">{selectedStaffForView?.isActive ? 'Active' : 'Inactive'}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">First Login Password Change</span><span className="text-slate-900 font-semibold">{selectedStaffForView?.mustChangePassword ? 'Yes' : 'No'}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Login Validity From</span><span className="text-slate-900 font-semibold">{fmtDate(selectedStaffForView?.loginValidityFrom)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Login Validity To</span><span className="text-slate-900 font-semibold">{fmtDate(selectedStaffForView?.loginValidityTo)}</span></p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <h4 className="text-base font-bold text-slate-900 mb-4">Assigned Vessels</h4>
                    {assignedVesselNames(selectedStaffForView).length > 0 ? (
                      <div className="space-y-2">
                        {assignedVesselNames(selectedStaffForView).map((name, idx) => (
                          <div key={`${name}-${idx}`} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 font-medium">
                            {name}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-slate-500">No vessels assigned.</p>
                    )}
                    <p className="mt-3 text-sm">
                      <span className="font-semibold text-slate-900">Assigned vessel count:</span>{' '}
                      <span className="text-slate-700">{assignedVesselCount(selectedStaffForView)}</span>
                    </p>
                  </div>

                </div>
              </ViewModal>

              <ViewModal
                isOpen={showVesselViewModal}
                onClose={() => {
                  setShowVesselViewModal(false);
                  setSelectedVessel(null);
                }}
                title={selectedVessel?.name ? `${selectedVessel.name} — view details` : 'Vessel details'}
                size="xl"
              >
                <div className="space-y-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600">
                        Client
                      </span>
                      <span className="font-semibold text-slate-900">{client?.companyName || '—'}</span>
                      <span className="mx-1 text-slate-300">|</span>
                      <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-600">
                        Fleet / group
                      </span>
                      <span className="font-medium text-slate-700">
                        {asText(selectedVessel?.fleet?.country || selectedVessel?.fleet?.name || selectedVessel?.fleet)}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <p className="text-lg sm:text-xl leading-none mb-4 text-slate-900 font-bold">
                      <span className="text-rose-600">*</span>Vessel Identification<span className="text-rose-600">*</span>{' '}
                      <span className="text-slate-500 text-sm font-semibold">({selectedVessel?.name || 'vessel'})</span>
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3 text-sm">
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Vessel name</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.name)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">IMO number</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.imo)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">MMSI number</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.mmsi)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Call sign</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.callSign)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Flag state</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.flagState)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Class society</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.classSociety)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Port of registry</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.portOfRegistry)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Place built (shipyard)</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.placeBuilt)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Vessel type</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.vesselType)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Password</span><span className="text-slate-500 italic font-semibold">Not shown</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Year built</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.yearBuilt)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">User ID</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.loginUserId)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Registered owner</span><span className="text-slate-900 font-semibold">{asText(selectedVessel?.registeredOwner)}</span></p>
                      <p className="flex justify-between gap-4"><span className="text-slate-500 font-medium">Status</span><span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-700 font-semibold">{asText(selectedVessel?.status)}</span></p>
                    </div>
                  </div>
                </div>
              </ViewModal>

              <EditModal
                isOpen={showVesselEditModal}
                onClose={() => {
                  setShowVesselEditModal(false);
                  setSelectedVessel(null);
                }}
                onSave={handleUpdateVessel}
                title="Edit Vessel"
                size="md"
                saveButtonText="Update Vessel"
              >
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-900">Complete vessel identification and status.</p>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fleet</label>
                    <input
                      type="text"
                      value={vesselEditForm.fleet}
                      onChange={(e) => setVesselEditForm((p) => ({ ...p, fleet: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg"
                      placeholder="Fleet name (optional)"
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">*Vessel Identification*</p>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Vessel name *</label>
                    <input
                      type="text"
                      required
                      value={vesselEditForm.name}
                      onChange={(e) => setVesselEditForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">IMO</label>
                      <input
                        type="text"
                        value={vesselEditForm.imo}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, '');
                          setVesselEditForm((p) => ({ ...p, imo: val }));
                        }}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">MMSI</label>
                      <input
                        type="text"
                        value={vesselEditForm.mmsi}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^0-9]/g, '');
                          setVesselEditForm((p) => ({ ...p, mmsi: val }));
                        }}
                        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Call sign</label>
                      <input type="text" value={vesselEditForm.callSign} onChange={(e) => setVesselEditForm((p) => ({ ...p, callSign: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Flag state</label>
                      <input type="text" value={vesselEditForm.flagState} onChange={(e) => setVesselEditForm((p) => ({ ...p, flagState: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Port of registry</label>
                      <input type="text" value={vesselEditForm.portOfRegistry} onChange={(e) => setVesselEditForm((p) => ({ ...p, portOfRegistry: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Vessel type</label>
                      <input type="text" value={vesselEditForm.vesselType} onChange={(e) => setVesselEditForm((p) => ({ ...p, vesselType: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Class society</label>
                      <input type="text" value={vesselEditForm.classSociety} onChange={(e) => setVesselEditForm((p) => ({ ...p, classSociety: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Year built</label>
                      <input type="number" min={1700} max={2100} value={vesselEditForm.yearBuilt} onChange={(e) => setVesselEditForm((p) => ({ ...p, yearBuilt: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Year" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Place built (shipyard)</label>
                      <input type="text" value={vesselEditForm.placeBuilt} onChange={(e) => setVesselEditForm((p) => ({ ...p, placeBuilt: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Shipyard / place built" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Registered owner</label>
                      <input type="text" value={vesselEditForm.registeredOwner} onChange={(e) => setVesselEditForm((p) => ({ ...p, registeredOwner: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">User ID</label>
                      <input type="text" value={vesselEditForm.loginUserId} onChange={(e) => setVesselEditForm((p) => ({ ...p, loginUserId: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Login ID (optional; also use vessel name to sign in)" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                      <input type="password" value={vesselEditForm.password} onChange={(e) => setVesselEditForm((p) => ({ ...p, password: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Vessel portal password (min. 6 characters)" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                    <select
                      value={vesselEditForm.status}
                      onChange={(e) => setVesselEditForm((p) => ({ ...p, status: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg"
                    >
                      <option value="Active">Active</option>
                      <option value="In Maintenance">In Maintenance</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>
              </EditModal>

              <AddModal
                isOpen={showVesselCreateModal}
                onClose={() => setShowVesselCreateModal(false)}
                onSave={handleCreateVessel}
                title="Create Vessel"
                size="xl"
                saveLabel="Create Vessel"
              >
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-900">Complete vessel identification and status.</p>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fleet</label>
                    <input
                      type="text"
                      value={vesselCreateForm.fleet}
                      onChange={(e) => setVesselCreateForm((p) => ({ ...p, fleet: e.target.value }))}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg"
                      placeholder="Fleet name (optional)"
                    />
                  </div>
                  <p className="text-sm font-semibold text-gray-900">*Vessel Identification*</p>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Vessel name *</label>
                    <input type="text" required value={vesselCreateForm.name} onChange={(e) => setVesselCreateForm((p) => ({ ...p, name: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Vessel name" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">IMO number</label>
                      <input type="text" value={vesselCreateForm.imo} onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        setVesselCreateForm((p) => ({ ...p, imo: val }));
                      }} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="IMO" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">MMSI number</label>
                      <input type="text" value={vesselCreateForm.mmsi} onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        setVesselCreateForm((p) => ({ ...p, mmsi: val }));
                      }} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="MMSI" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Call sign</label>
                      <input type="text" value={vesselCreateForm.callSign} onChange={(e) => setVesselCreateForm((p) => ({ ...p, callSign: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Call sign" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Flag state</label>
                      <input type="text" value={vesselCreateForm.flagState} onChange={(e) => setVesselCreateForm((p) => ({ ...p, flagState: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Flag state" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Port of registry</label>
                      <input type="text" value={vesselCreateForm.portOfRegistry} onChange={(e) => setVesselCreateForm((p) => ({ ...p, portOfRegistry: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Port of registry" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Vessel type</label>
                      <input type="text" value={vesselCreateForm.vesselType} onChange={(e) => setVesselCreateForm((p) => ({ ...p, vesselType: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Vessel type" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Class society</label>
                      <input type="text" value={vesselCreateForm.classSociety} onChange={(e) => setVesselCreateForm((p) => ({ ...p, classSociety: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Class society" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Year built</label>
                      <input type="number" min={1700} max={2100} value={vesselCreateForm.yearBuilt} onChange={(e) => setVesselCreateForm((p) => ({ ...p, yearBuilt: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Year" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Place built (shipyard)</label>
                      <input type="text" value={vesselCreateForm.placeBuilt} onChange={(e) => setVesselCreateForm((p) => ({ ...p, placeBuilt: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Shipyard / place built" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Registered owner</label>
                      <input type="text" value={vesselCreateForm.registeredOwner} onChange={(e) => setVesselCreateForm((p) => ({ ...p, registeredOwner: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Registered owner" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">User ID</label>
                      <input type="text" value={vesselCreateForm.loginUserId} onChange={(e) => setVesselCreateForm((p) => ({ ...p, loginUserId: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Login ID (optional; also use vessel name to sign in)" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
                      <input type="password" value={vesselCreateForm.password} onChange={(e) => setVesselCreateForm((p) => ({ ...p, password: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg" placeholder="Vessel portal password (min. 6 characters)" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
                    <select value={vesselCreateForm.status} onChange={(e) => setVesselCreateForm((p) => ({ ...p, status: e.target.value }))} className="w-full px-3 py-2.5 border border-gray-300 rounded-lg">
                      <option value="Active">Active</option>
                      <option value="In Maintenance">In Maintenance</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>
              </AddModal>

              <DeleteModal
                isOpen={showVesselDeleteModal}
                onClose={() => {
                  if (!isDeletingVessel) {
                    setShowVesselDeleteModal(false);
                    setSelectedVessel(null);
                  }
                }}
                onConfirm={handleDeleteVessel}
                title="Delete Vessel"
                itemName={selectedVessel?.name || 'Vessel'}
                warningMessage="This action cannot be undone."
                isLoading={isDeletingVessel}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
