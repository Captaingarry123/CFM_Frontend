import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function DaOfficerPortalShell() {
  return null;
}

export default function DaOfficerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={DaOfficerPortalShell} />;
}
