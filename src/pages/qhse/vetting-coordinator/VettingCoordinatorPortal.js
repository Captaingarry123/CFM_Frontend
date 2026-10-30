import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';
import QhsePortal from '../QhsePortal';

function VettingCoordinatorPortalShell() {
  return <QhsePortal defaultRole="vetting-coordinator" />;
}

export default function VettingCoordinatorPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={VettingCoordinatorPortalShell} />;
}
