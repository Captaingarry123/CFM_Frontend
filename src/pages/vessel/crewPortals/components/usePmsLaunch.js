import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { validateContractLogin } from '../../../../utils/contractAuth';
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
} from '../utils/pmsLaunch';

export function usePmsLaunch(session) {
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

  const handleLaunchClick = useCallback(
    (event) => {
      const trigger = isPmsLaunchTrigger(event.target);
      if (!trigger) return false;
      event.preventDefault();
      event.stopPropagation();
      if (PMS_LAUNCH_ENABLED) {
        openModal();
      }
      return true;
    },
    [openModal]
  );

  const handleSubmit = useCallback(async () => {
    const userId = loginId.trim();
    if (!userId) {
      toast.error('Please enter your Contract ID');
      return;
    }

    if (session?.id && !contractIdsMatch(userId, session.id)) {
      toast.error('Contract ID does not match your signed-in session');
      return;
    }

    try {
      setSubmitting(true);
      const result = await validateContractLogin({
        userId,
        selectedRank: session?.rank,
        vesselName: session?.vessel
      });

      if (!result.ok) {
        toast.error(result.reason || 'Invalid credentials');
        return;
      }

      const contract = result.contract || {};
      const pmsSession = await createPmsSession({
        contractId: userId,
        crewMember: contract.crewMember || session?.crewMember || '',
        crewMemberFull: contract.crewMemberFull || contract.crewMember || session?.fullName || '',
        rank: contract.rank || session?.rank || '',
        vessel: contract.vessel || session?.vessel || '',
      });

      if (pmsSession?.sessionToken) {
        saveActivePmsSession({
          sessionToken: pmsSession.sessionToken,
          loginAt: pmsSession.loginAt,
          status: 'online',
        });
        notifyPmsSessionUpdated();
      }

      setOpen(false);
      setLoginId('');
      openPmsApplication();
      toast.success('Opening TechDex PMS…');
    } catch (err) {
      toast.error(err?.message || 'Unable to launch PMS');
    } finally {
      setSubmitting(false);
    }
  }, [loginId, session]);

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
