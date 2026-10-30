import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { validateContractLogin } from '../../../../utils/contractAuth';
import useDemoLoginMode from '../../../../hooks/useDemoLoginMode';
import {
  createPmsSession,
  notifyPmsSessionUpdated,
  saveActivePmsSession,
} from '../../../../utils/pmsSessionService';
import PmsLaunchLoginModal from './PmsLaunchLoginModal';
import {
  contractIdsMatch,
  isPmsLaunchTrigger,
  openPmsApplication,
  PMS_LAUNCH_ENABLED
} from './utils/pmsLaunch';

export function usePmsLaunch(session) {
  const demoLogin = useDemoLoginMode();
  const [open, setOpen] = useState(false);
  const [loginId, setLoginId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const openModal = useCallback(() => {
    setLoginId('');
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    if (submitting) return;
    setOpen(false);
    setLoginId('');
  }, [submitting]);

  useEffect(() => {
    if (!open || !demoLogin.enabled) return;
    setLoginId(session?.id || '');
  }, [open, demoLogin.enabled, session?.id]);

  const launchPmsFromSession = useCallback(async (portalSession, contractId) => {
    const userId = String(contractId || portalSession?.id || '').trim();
    const pmsSession = await createPmsSession({
      contractId: userId,
      crewMember: portalSession?.crewMember,
      crewMemberFull: portalSession?.crewMemberFull || portalSession?.fullName || portalSession?.crewMember,
      rank: portalSession?.rank,
      vessel: portalSession?.vessel,
    });

    if (pmsSession?.sessionToken) {
      saveActivePmsSession({
        sessionToken: pmsSession.sessionToken,
        loginAt: pmsSession.loginAt,
        status: 'online',
        contractId: String(userId).trim().toUpperCase(),
        crewMember: portalSession?.crewMember,
        rank: portalSession?.rank,
        vessel: portalSession?.vessel,
      });
      notifyPmsSessionUpdated();
    }

    setOpen(false);
    setLoginId('');
    openPmsApplication(portalSession);
    toast.success(`Opening TechDex PMS as ${portalSession?.rank || 'crew'}…`);
  }, []);

  const handleLaunchClick = useCallback(
    (event) => {
      const trigger = isPmsLaunchTrigger(event.target);
      if (!trigger) return false;
      event.preventDefault();
      event.stopPropagation();
      if (!PMS_LAUNCH_ENABLED) return true;
      if (demoLogin.enabled) {
        launchPmsFromSession(session, session?.id).catch((err) => {
          toast.error(err?.message || 'Unable to launch PMS');
        });
        return true;
      }
      openModal();
      return true;
    },
    [demoLogin.enabled, launchPmsFromSession, openModal, session]
  );

  const handleSubmit = useCallback(async () => {
    const userId = loginId.trim();
    if (demoLogin.enabled) {
      try {
        setSubmitting(true);
        await launchPmsFromSession(session, userId || session?.id);
      } catch (err) {
        toast.error(err?.message || 'Unable to launch PMS');
      } finally {
        setSubmitting(false);
      }
      return;
    }
    if (!userId) {
      toast.error('Please enter your Contract ID');
      return;
    }

    const ownsThisPortal = Boolean(session?.id) && contractIdsMatch(userId, session.id);
    if (session?.id && !ownsThisPortal) {
      toast.error('Use the Contract ID for this portal. Another crew member cannot sign in here.');
      return;
    }

    try {
      setSubmitting(true);

      let contract = {};
      const result = await validateContractLogin({
        userId,
        selectedRank: session?.rank,
        vesselName: session?.vessel
      });

      if (result.ok) {
        contract = result.contract || {};
      } else if (!ownsThisPortal) {
        toast.error(result.reason || 'Invalid credentials');
        return;
      }

      const portalSession = {
        ...session,
        id: contract.id || contract.contractId || session?.id || userId,
        crewMember: contract.crewMember || session?.crewMember || '',
        rank: contract.rank || session?.rank || '',
        vessel: contract.vessel || session?.vessel || '',
      };

      await launchPmsFromSession(portalSession, userId);
    } catch (err) {
      toast.error(err?.message || 'Unable to launch PMS');
    } finally {
      setSubmitting(false);
    }
  }, [demoLogin.enabled, launchPmsFromSession, loginId, session]);

  const overlay =
    open &&
    createPortal(
      <PmsLaunchLoginModal
        open={open}
        session={session}
        loginId={loginId}
        onLoginIdChange={setLoginId}
        onSubmit={handleSubmit}
        onClose={closeModal}
        submitting={submitting}
      />,
      document.body
    );

  return {
    handleLaunchClick,
    pmsLaunchOverlay: overlay
  };
}
