import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';
import QhsePortal from '../QhsePortal';

function PscCoordinatorPortalShell() {
  return <QhsePortal defaultRole="psc-coordinator" />;
}

export default function PscCoordinatorPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={PscCoordinatorPortalShell} />;
}
