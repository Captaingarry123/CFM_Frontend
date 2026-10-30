import { useEffect } from 'react';
import { Users } from 'lucide-react';
import { TEAM_AUTH_KEY } from './teamData';
import LoginPortalLayout, {
  LoginPortalBack,
  LoginPortalCard,
  LoginPortalHeader,
} from '../components/auth/LoginPortalLayout';

export { TEAM_AUTH_KEY };

const TeamLogin = () => {
  useEffect(() => {
    try {
      localStorage.removeItem(TEAM_AUTH_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <LoginPortalLayout width="md">
      <LoginPortalBack to="/">Back to home</LoginPortalBack>
      <LoginPortalCard>
        <LoginPortalHeader
          title="Team Login"
          subtitle="Team access is issued individually by DexCentral"
          badge={(
            <span className="login-portal-badge">
              <Users size={14} />
              Team Portal
            </span>
          )}
        />
        <p className="login-portal-error" role="status" style={{ marginTop: 8, lineHeight: 1.5 }}>
          This portal does not accept a shared password, and browser storage cannot open the
          dashboard. Ask your DexCentral administrator for an individual account.
        </p>
      </LoginPortalCard>
    </LoginPortalLayout>
  );
};

export default TeamLogin;
