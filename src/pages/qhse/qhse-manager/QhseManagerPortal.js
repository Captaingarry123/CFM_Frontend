import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';
import QhsePortal from '../QhsePortal';

function QhseManagerPortalShell() {
  return <QhsePortal defaultRole="qhse-manager" />;
}

export default function QhseManagerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={QhseManagerPortalShell} />;
}
