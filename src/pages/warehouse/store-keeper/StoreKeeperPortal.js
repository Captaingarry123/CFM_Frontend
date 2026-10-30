import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function StoreKeeperPortalShell() {
  return null;
}

export default function StoreKeeperPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={StoreKeeperPortalShell} />;
}
