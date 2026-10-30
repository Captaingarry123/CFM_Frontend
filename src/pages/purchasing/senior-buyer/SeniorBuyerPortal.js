import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function SeniorBuyerPortalShell() {
  return null;
}

export default function SeniorBuyerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={SeniorBuyerPortalShell} />;
}
