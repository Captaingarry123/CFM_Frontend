import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function PurchasingManagerPortalShell() {
  return null;
}

export default function PurchasingManagerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={PurchasingManagerPortalShell} />;
}
