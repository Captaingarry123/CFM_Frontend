import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function VendorManagerPortalShell() {
  return null;
}

export default function VendorManagerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={VendorManagerPortalShell} />;
}
