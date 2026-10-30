import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function DispatchCoordinatorPortalShell() {
  return null;
}

export default function DispatchCoordinatorPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={DispatchCoordinatorPortalShell} />;
}
