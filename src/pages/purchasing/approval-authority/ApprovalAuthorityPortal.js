import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function ApprovalAuthorityPortalShell() {
  return null;
}

export default function ApprovalAuthorityPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={ApprovalAuthorityPortalShell} />;
}
