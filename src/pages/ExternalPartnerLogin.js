import { useEffect } from 'react';
import { HeartHandshake } from 'lucide-react';
import LoginPortalLayout, {
  LoginPortalBack,
  LoginPortalCard,
  LoginPortalHeader,
} from '../components/auth/LoginPortalLayout';

export const PARTNER_AUTH_KEY = 'dexcentral_partner_auth';

const clearPartnerAuth = () => {
  try {
    localStorage.removeItem(PARTNER_AUTH_KEY);
  } catch {
    /* ignore */
  }
};

const ExternalPartnerLogin = () => {
  useEffect(() => {
    clearPartnerAuth();
  }, []);

  return (
    <LoginPortalLayout width="md">
      <LoginPortalBack to="/login">Back to portal selection</LoginPortalBack>
      <LoginPortalCard>
        <LoginPortalHeader
          title="External Partner Login"
          subtitle="Partner access is issued individually by DexCentral"
          badge={(
            <span className="login-portal-badge">
              <HeartHandshake size={14} />
              External Partner
            </span>
          )}
        />
        <p className="login-portal-error" role="status" style={{ marginTop: 8, lineHeight: 1.5 }}>
          This portal does not accept a shared password, and browser storage cannot open the
          dashboard. Ask your DexCentral administrator for an individual partner account.
        </p>
      </LoginPortalCard>
    </LoginPortalLayout>
  );
};

export default ExternalPartnerLogin;
