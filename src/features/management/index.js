/**
 * Screens for reporting to management, by menu id. The portals that show them only
 * need a menu item with the same id. Render them only while they are open.
 */
import DepartmentReportsScreen from './DepartmentReportsScreen';
import SpendingRequestsScreen from './SpendingRequestsScreen';
import OffHireScreen from './OffHireScreen';

export { DepartmentReportsScreen, SpendingRequestsScreen, OffHireScreen };

export const MANAGEMENT_SCREENS = {
  'dept-reports': DepartmentReportsScreen,
  'spend-requests': SpendingRequestsScreen,
  'off-hire': OffHireScreen,
};
