/** Screens shared by the three portals. The nav list of a portal decides which of them it shows. */
import RiskHeatMapScreen from '../../components/risk/screens/RiskHeatMap';
import RiskRegisterScreen from '../../components/risk/screens/RiskRegister';
import { IndicatorsScreen, IndicatorTrendsScreen } from '../../components/risk/screens/Indicators';
import { LossesSavingsScreen, LossEventsScreen } from '../../components/risk/screens/Money';
import {
  CreateScreen,
  EscalationsScreen,
  InboxScreen,
  RecommendationsScreen,
  TasksScreen,
} from '../../components/risk/screens/Work';
import {
  ActionFollowUpScreen,
  RiskLogScreen,
  RiskReportsScreen,
  RiskTeamScreen,
  TreatmentActionsScreen,
} from '../../components/risk/screens/Actions';
import {
  BankChangesScreen,
  DataProtectionScreen,
  GiftsInterestsScreen,
  RegulatoryChangesScreen,
  SupplierPortalScreen,
  VendorScreeningScreen,
} from '../../components/risk/screens/Compliance';
import {
  GoodsDiscrepanciesScreen,
  HubStockScreen,
  PoTrackingScreen,
  QhseScreen,
  ReleasedToFinanceScreen,
  VendorsScreen,
  VesselBudgetsScreen,
} from '../../components/risk/screens/Departments';
import {
  DataQualityScreen,
  DataSourcesScreen,
  HierarchyScreen,
  SettingsScreen,
  WorkflowsScreen,
} from '../../components/risk/screens/Reference';

const screens = {
  'heat-map': RiskHeatMapScreen,
  'risk-register': RiskRegisterScreen,
  indicators: IndicatorsScreen,
  'indicator-trends': IndicatorTrendsScreen,
  'losses-savings': LossesSavingsScreen,
  'loss-events': LossEventsScreen,

  inbox: InboxScreen,
  recommendations: RecommendationsScreen,
  tasks: TasksScreen,
  escalations: EscalationsScreen,
  create: CreateScreen,

  'treatment-actions': TreatmentActionsScreen,
  'action-follow-up': ActionFollowUpScreen,
  'risk-reports': RiskReportsScreen,
  team: RiskTeamScreen,
  'risk-log': RiskLogScreen,

  'vendor-screening': VendorScreeningScreen,
  'bank-changes': BankChangesScreen,
  'gifts-interests': GiftsInterestsScreen,
  'data-protection': DataProtectionScreen,
  'regulatory-changes': RegulatoryChangesScreen,
  'supplier-portal': SupplierPortalScreen,

  qhse: QhseScreen,
  'po-tracking': PoTrackingScreen,
  'vessel-budgets': VesselBudgetsScreen,
  'hub-stock': HubStockScreen,
  vendors: VendorsScreen,
  'goods-discrepancies': GoodsDiscrepanciesScreen,
  'released-to-finance': ReleasedToFinanceScreen,

  'data-quality': DataQualityScreen,
  'data-sources': DataSourcesScreen,
  hierarchy: HierarchyScreen,
  workflows: WorkflowsScreen,
  settings: SettingsScreen,
};

/** Screens that have nothing to show without one kind of data. The others show what is known and a dash for the rest. */
export const SCREEN_NEEDS = {
  'losses-savings': 'money',
  'loss-events': 'lossEvents',
  'risk-log': 'riskLog',
  'regulatory-changes': 'regulatoryChanges',
  'supplier-portal': 'supplierPortalUsers',
  'data-quality': 'dataChecks',
  'data-sources': 'dataSources',
  vendors: 'vendors',
  qhse: 'departments',
  'po-tracking': 'departments',
  'vessel-budgets': 'departments',
  'hub-stock': 'departments',
  'goods-discrepancies': 'departments',
  'released-to-finance': 'departments',
};

export default screens;
