import React, { Suspense, lazy } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Loading } from '../components/common';
import { Navigate } from 'react-router-dom';
import { isTechnicalHubUser } from '../utils/technicalHubAuth';

const QhsePortal = lazy(() => import('./qhse/QhsePortal'));

const normalizeRoleText = (text = '') =>
  String(text).toLowerCase().trim().replace(/[_-]/g, ' ').replace(/\s+/g, ' ');

const ClientDashboard = () => {
  const { user } = useAuth();

  if (isTechnicalHubUser(user)) {
    return <Navigate to="/technical/hub" replace />;
  }

  const loginRole = String(user?.loginRole || '').toLowerCase();
  const currentRole = normalizeRoleText(user?.staffDesignation || user?.designation);
  const isOpsManagerRole =
    user?.loginRole === 'ops-manager' || currentRole.includes('ops manager');
  const isTechDirectorRole =
    !isOpsManagerRole && (user?.loginRole === 'tech-director' || currentRole.includes('tech director'));
  const isMarineSuperintendentRole =
    user?.loginRole === 'marine-superintendent' ||
    (currentRole.includes('marine superintendent') && !currentRole.includes('crew'));
  const isTechSuperintendentRole =
    !isMarineSuperintendentRole &&
    (user?.loginRole === 'tech-superintendent' || currentRole.includes('tech superintendent'));
  const isPortCaptainRole =
    user?.loginRole === 'port-captain' || currentRole.includes('port captain');
  const isPortEngineerRole =
    user?.loginRole === 'port-engineer' ||
    currentRole.includes('port engineer') ||
    currentRole.includes('tech officer') ||
    currentRole.includes('technical officer');
  const isDexCentralRbacRole =
    user?.loginRole === 'dexcentral-rbac' || currentRole.includes('dexcentral rbac');
  const isMdOrDirectorRole =
    !isTechDirectorRole &&
    (loginRole === 'md-director' ||
      currentRole === 'md' ||
      currentRole.includes('managing director') ||
      (currentRole.includes('director') && !currentRole.includes('fleet') && !currentRole.includes('hr')) ||
      currentRole === 'ceo');
  const isFleetDirectorRole = loginRole === 'fleet-director' || currentRole === 'fleet director' || currentRole.includes('fleet director');
  const isHrDirectorRole = loginRole === 'hr-director' || currentRole === 'hr director' || currentRole.includes('hr director');
  const isDpaRole = loginRole === 'dpa' || currentRole === 'dpa' || currentRole.includes('designated person ashore');
  const isCrewingManagerRole =
    loginRole === 'crewing-manager' ||
    currentRole === 'crewing manager' ||
    currentRole.includes('crewing manager') ||
    currentRole.includes('crew manager');
  const isCrewSuperintendentRole =
    !isTechSuperintendentRole &&
    !isMarineSuperintendentRole &&
    (loginRole === 'crew-supt' ||
      currentRole === 'crew superintendent' ||
      currentRole.includes('crew superintendent') ||
      currentRole.includes('crew supt'));
  const isCrewingOfficerRole =
    loginRole === 'crewing-officer' ||
    currentRole === 'crewing officer' ||
    currentRole.includes('crewing officer') ||
    currentRole.includes('crew officer') ||
    currentRole.includes('senior officer') ||
    currentRole.includes('senior crewing');
  const currentName = normalizeRoleText(user?.staffName || user?.fullName || '');
  const isCrewingAssistantRole =
    loginRole === 'crewing-asst' ||
    currentRole === 'crewing assistant' ||
    currentRole === 'crewing asst' ||
    currentRole.includes('crewing assistant') ||
    currentRole.includes('crewing asst') ||
    currentRole.includes('crew assistant') ||
    currentRole.includes('crew asst') ||
    currentRole === 'asst' ||
    currentRole.includes('crewing assist') ||
    currentName === 'crewing assistant' ||
    currentName === 'crewing asst' ||
    currentName === 'crewing asst login' ||
    currentName.includes('crewing asst') ||
    currentName.includes('crewing assistant') ||
    currentName === 'ca';

  const isFleetSafetyOfficerRole =
    loginRole === 'fleet-safety-officer' ||
    currentRole.includes('fleet safety officer') ||
    (
      currentRole.includes('safety') &&
      currentRole.includes('officer') &&
      !currentRole.includes('environment') &&
      !currentRole.includes('compliance')
    );
  const departmentCategory = String(user?.departmentCategory || user?.category || '').toLowerCase();
  const isQhseRole =
    !isDpaRole &&
    !isFleetSafetyOfficerRole &&
    ([
      'safety-manager',
      'safety-supt',
      'safety-asst',
      'qhse-manager',
      'vetting-coordinator',
      'psc-coordinator',
      'env-compliance-officer',
    ].includes(loginRole) ||
      currentRole.includes('safety') ||
      currentRole.includes('qhse') ||
      currentRole.includes('vetting') ||
      currentRole.includes('psc') ||
      currentRole.includes('environment compliance') ||
      currentRole.includes('compliance officer') ||
      departmentCategory === 'administration' ||
      departmentCategory === 'qhse');

  if (isOpsManagerRole) {
    return <Navigate to="/client/ops-manager/ops-portal" replace />;
  }
  if (isCrewingAssistantRole) {
    return <Navigate to="/client/crewing-asst/s-dashboard" replace />;
  }
  if (isCrewSuperintendentRole) {
    return <Navigate to="/client/crew-supt/s-dash" replace />;
  }
  if (isFleetDirectorRole) {
    return <Navigate to="/client/fleet-director/dashboard" replace />;
  }
  if (isHrDirectorRole) {
    return <Navigate to="/client/hr-director/dashboard" replace />;
  }
  if (isTechDirectorRole) {
    return <Navigate to="/client/tech-director/td-portal" replace />;
  }
  if (isMarineSuperintendentRole) {
    return <Navigate to="/client/marine-superintendent/ms-portal" replace />;
  }
  if (isTechSuperintendentRole) {
    return <Navigate to="/client/tech-superintendent/ts-portal" replace />;
  }
  if (isPortCaptainRole) {
    return <Navigate to="/client/port-captain/pc-portal" replace />;
  }
  if (isPortEngineerRole) {
    return <Navigate to="/client/port-engineer/to-portal" replace />;
  }
  if (isDexCentralRbacRole) {
    return <Navigate to="/client/dexcentral-rbac/dashboard" replace />;
  }
  if (isMdOrDirectorRole) {
    return <Navigate to="/client/md-director/dashboard" replace />;
  }
  if (isDpaRole) {
    return <Navigate to="/client/dpa/dash" replace />;
  }
  if (isFleetSafetyOfficerRole) {
    return <Navigate to="/client/fleet-safety-officer/dash" replace />;
  }
  if (loginRole === 'safety-manager' || currentRole.includes('safety manager')) {
    return <Navigate to="/client/safety-manager/dash" replace />;
  }
  if (loginRole === 'safety-supt' || currentRole.includes('safety superintendent') || currentRole.includes('safety supt')) {
    return <Navigate to="/client/safety-superintendent/dash" replace />;
  }
  if (loginRole === 'safety-asst' || currentRole.includes('safety assistant') || currentRole.includes('safety asst')) {
    return <Navigate to="/client/safety-assistant/dash" replace />;
  }
  if (loginRole === 'qhse-manager' || currentRole.includes('qhse manager')) {
    return <Navigate to="/client/qhse-manager/qm-overview" replace />;
  }
  if (loginRole === 'vetting-coordinator' || currentRole.includes('vetting')) {
    return <Navigate to="/client/vetting-coordinator/vc-overview" replace />;
  }
  if (loginRole === 'psc-coordinator' || currentRole.includes('psc')) {
    return <Navigate to="/client/psc-coordinator/psc-overview" replace />;
  }
  if (loginRole === 'env-compliance-officer' || currentRole.includes('environment') || currentRole.includes('compliance officer')) {
    return <Navigate to="/client/env-compliance-officer/eco-overview" replace />;
  }
  if (isCrewingManagerRole) {
    return <Navigate to="/client/crewing-manager/s-dash" replace />;
  }
  if (isCrewingOfficerRole) {
    return <Navigate to="/client/crewing-officer/s-dash" replace />;
  }
  if (isQhseRole) {
    return (
      <Suspense fallback={<Loading message="Loading portal..." fullScreen size="lg" />}>
        <QhsePortal />
      </Suspense>
    );
  }

  return <Navigate to="/client/portal" replace />;
};

export default ClientDashboard;
