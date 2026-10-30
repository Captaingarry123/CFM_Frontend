import { RankScreenRoutes } from '../../shared/rankPortalRouting';
import { DEFAULT_PAGE_ID } from './portals/routes';

function AssistTechnicalManagerPortalShell() {
  return null;
}

export default function AssistTechnicalManagerPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={AssistTechnicalManagerPortalShell} />;
}
