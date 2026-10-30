import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function FinanceDirectorPortalShell() {
  return null;
}

export default function FinanceDirectorPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={FinanceDirectorPortalShell} />;
}
