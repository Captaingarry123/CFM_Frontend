/**
 * Maps each nav id to its screen. The screens live in src/features/client-admin
 * so a future department-manager portal can reuse Leave Cover and the Vessel Hub.
 */
import UsersScreen from '../../../features/client-admin/UsersScreen';
import TeamsScreen from '../../../features/client-admin/TeamsScreen';
import LeaveCoverScreen from '../../../features/client-admin/LeaveCoverScreen';
import VesselsScreen from '../../../features/client-admin/VesselsScreen';
import VesselHubScreen from '../../../features/client-admin/VesselHubScreen';
import ApprovalLimitsScreen from '../../../features/client-admin/ApprovalLimitsScreen';
import FormsLibraryScreen from '../../../features/forms/FormsLibraryScreen';

const screens = {
  users: UsersScreen,
  teams: TeamsScreen,
  'leave-cover': LeaveCoverScreen,
  vessels: VesselsScreen,
  'vessel-hub': VesselHubScreen,
  'approval-limits': ApprovalLimitsScreen,
  'forms-library': FormsLibraryScreen,
};

export default screens;
