import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARTNER_AUTH_KEY } from './ExternalPartnerLogin';

const ExternalPartnerDashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    try {
      localStorage.removeItem(PARTNER_AUTH_KEY);
    } catch {
      /* ignore */
    }
    navigate('/partner/login', { replace: true });
  }, [navigate]);

  return null;
};

export default ExternalPartnerDashboard;
