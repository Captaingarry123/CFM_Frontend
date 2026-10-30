import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function AuditorPortalShell() {
  return null;
}

export default function AuditorPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={AuditorPortalShell} />;
}
