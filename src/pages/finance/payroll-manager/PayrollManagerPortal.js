import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function PayrollManagerPortalShell() {
  return null;
}

export default function PayrollManagerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={PayrollManagerPortalShell} />;
}
