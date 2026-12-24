/** Screens shared by the four on-board portals. The nav list of a portal decides which of them it shows. */
import OnboardDashboard from '../../components/onboard/screens/Dashboard';
import {
  HazardsScreen, InboxWithoutWorkspace, InjuriesScreen, JobsScreen, OnboardInboxScreen, PermitsScreen, QhseReportsScreen,
} from '../../components/onboard/screens/Work';
import {
  ConsumablesScreen, CylindersScreen, DetectorsScreen, SafetyEquipmentScreen, WorkshopScreen,
} from '../../components/onboard/screens/Equipment';
import {
  ConsultationsScreen, HygieneScreen, MedicalFitnessScreen, MedicineChestScreen, RadioAdviceScreen,
} from '../../components/onboard/screens/Medical';
import {
  CertificatesScreen, EmergencyDutiesScreen, OnboardSettingsScreen, RestHoursScreen,
} from '../../components/onboard/screens/Personal';

const screens = {
  dashboard: OnboardDashboard,
  inbox: OnboardInboxScreen,

  jobs: JobsScreen,
  permits: PermitsScreen,
  workshop: WorkshopScreen,
  cylinders: CylindersScreen,
  consumables: ConsumablesScreen,

  'gas-detectors': DetectorsScreen,
  lsa: SafetyEquipmentScreen,
  hazards: HazardsScreen,
  injuries: InjuriesScreen,
  'qhse-reports': QhseReportsScreen,

  consultations: ConsultationsScreen,
  'radio-advice': RadioAdviceScreen,
  'medicine-chest': MedicineChestScreen,
  'medical-fitness': MedicalFitnessScreen,
  hygiene: HygieneScreen,

  'rest-hours': RestHoursScreen,
  certificates: CertificatesScreen,
  'emergency-duties': EmergencyDutiesScreen,
  settings: OnboardSettingsScreen,
};

/** What a screen shows while the on-board data cannot be loaded. */
export const SCREEN_FALLBACKS = { inbox: InboxWithoutWorkspace };

export default screens;
