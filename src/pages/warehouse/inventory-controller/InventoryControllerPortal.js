import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function InventoryControllerPortalShell() {
  return null;
}

export default function InventoryControllerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={InventoryControllerPortalShell} />;
}
