import React, { Suspense, lazy } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Loading } from '../components/common';
import { Navigate } from 'react-router-dom';
import { hasTechnicalHubSession, isTechnicalHubUser } from '../utils/technicalHubAuth';

const MDDirectorPortal = lazy(() => import('./MDDirectorPortal'));
const FleetDirectorPortal = lazy(() => import('./FleetDirectorPortal'));
const HRDirectorPortal = lazy(() => import('./HRDirectorPortal'));
const DPAPortal = lazy(() => import('./DPAPortal'));
const CrewingManagerPortalDashboard = lazy(() => import('./CrewingManagerPortalDashboard'));
const CrewSuperintendentPortal = lazy(() => import('./crewingSuperintendent/CrewSuperintendentPortal'));
const CrewingOfficerPortal = lazy(() => import('./crewingOfficer/CrewingOfficerPortal'));
const CrewingAssistantPortal = lazy(() => import('./crewingAssistant/CrewingAssistantPortal'));
const TechDirectorPortal = lazy(() => import('./TechDirectorPortal'));
const TechSuperintendentPortal = lazy(() => import('./TechSuperintendentPortal'));
const PortCaptainPortal = lazy(() => import('./PortCaptainPortal'));
const PortEngineerPortal = lazy(() => import('./PortEngineerPortal'));
const MarineSuperintendentPortal = lazy(() => import('./MarineSuperintendentPortal'));
const DexCentralRbacPortal = lazy(() => import('./DexCentralRbacPortal'));
const OpsManagerPortal = lazy(() => import('./OpsManagerPortal'));
const QhsePortal = lazy(() => import('./qhse/QhsePortal'));

const normalizeRoleText = (text = '') =>
  String(text).toLowerCase().trim().replace(/[_-]/g, ' ').replace(/\s+/g, ' ');

const ClientDashboard = () => {
  const { user } = useAuth();

  if (isTechnicalHubUser(user) || hasTechnicalHubSession()) {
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

  const departmentCategory = String(user?.departmentCategory || user?.category || '').toLowerCase();
  const isQhseRole =
    !isDpaRole &&
    ([
      'safety-manager',
      'safety-supt',
      'fleet-safety-officer',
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

  let PortalComponent = null;

  if (isOpsManagerRole) {
    PortalComponent = OpsManagerPortal;
  } else if (isCrewingAssistantRole) {
    PortalComponent = CrewingAssistantPortal;
  } else if (isCrewSuperintendentRole) {
    PortalComponent = CrewSuperintendentPortal;
  } else if (isFleetDirectorRole) {
    PortalComponent = FleetDirectorPortal;
  } else if (isHrDirectorRole) {
    PortalComponent = HRDirectorPortal;
  } else if (isTechDirectorRole) {
    PortalComponent = TechDirectorPortal;
  } else if (isMarineSuperintendentRole) {
    PortalComponent = MarineSuperintendentPortal;
  } else if (isTechSuperintendentRole) {
    PortalComponent = TechSuperintendentPortal;
  } else if (isPortCaptainRole) {
    PortalComponent = PortCaptainPortal;
  } else if (isPortEngineerRole) {
    PortalComponent = PortEngineerPortal;
  } else if (isDexCentralRbacRole) {
    PortalComponent = DexCentralRbacPortal;
  } else if (isMdOrDirectorRole) {
    PortalComponent = MDDirectorPortal;
  } else if (isDpaRole) {
    PortalComponent = DPAPortal;
  } else if (isQhseRole) {
    PortalComponent = QhsePortal;
  } else if (isCrewingManagerRole) {
    PortalComponent = CrewingManagerPortalDashboard;
  } else if (isCrewingOfficerRole) {
    PortalComponent = CrewingOfficerPortal;
  }

  if (!PortalComponent) {
    return <Navigate to="/client/portal" replace />;
  }

  return (
    <Suspense fallback={<Loading message="Loading portal..." fullScreen size="lg" />}>
      <PortalComponent />
    </Suspense>
  );
};

export default ClientDashboard;
