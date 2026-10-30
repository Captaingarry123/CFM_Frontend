import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';
import QhsePortal from '../QhsePortal';

function EnvComplianceOfficerPortalShell() {
  return <QhsePortal defaultRole="env-compliance-officer" />;
}

export default function EnvComplianceOfficerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={EnvComplianceOfficerPortalShell} />;
}
