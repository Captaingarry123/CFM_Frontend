/** Builds one of the three Risk & Compliance portals. See createDepartmentPortal for what a definition holds. */
import riskApi from '../../services/riskApi';
import riskDepartment from '../../components/risk/department';
import { createDepartmentPortal } from '../shared/createDepartmentPortal';
import screens, { SCREEN_NEEDS } from './screens';
import { useNavBadges } from './useNavBadges';

const shared = { department: riskDepartment, api: riskApi, screens, screenNeeds: SCREEN_NEEDS, useNavBadges };

export const createRiskPortal = ({ basePath, account, api, isSample, ...definition }) =>
  createDepartmentPortal(definition, shared, { basePath, account, api, isSample });
