import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function WarehouseManagerPortalShell() {
  return null;
}

export default function WarehouseManagerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={WarehouseManagerPortalShell} />;
}
