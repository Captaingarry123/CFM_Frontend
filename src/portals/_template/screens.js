/**
 * Maps each nav id to the component that renders it.
 *
 * Screens come from shared feature folders (src/components/<domain> today,
 * src/features/<domain> once those move). A portal folder should contain
 * almost no screen code of its own: if you find yourself writing a big screen
 * here, it probably belongs in a shared folder so other portals can reuse it.
 */
import TemplateDashboard from './TemplateDashboard';
import LiveCrewProfileDirectory from '../../components/portal/LiveCrewProfileDirectory';

const screens = {
  dashboard: TemplateDashboard,
  'crew-database': LiveCrewProfileDirectory,
};

export default screens;
