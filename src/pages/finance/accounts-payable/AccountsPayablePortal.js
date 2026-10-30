import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function AccountsPayablePortalShell() {
  return null;
}

export default function AccountsPayablePortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={AccountsPayablePortalShell} />;
}
