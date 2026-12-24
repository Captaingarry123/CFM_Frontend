/** What the shared workspace needs to know about Finance. The parts are explained in ../risk/department.js. */
import { buildFinanceModel } from './model';
import { FORMS, stepFormOf } from './forms';
import { recordFields } from './recordFields';
import { CREATE_TILES, DUTIES } from './roles';

const financeDepartment = {
  buildModel: buildFinanceModel,
  forms: FORMS,
  stepFormOf,
  recordFields,
  duties: DUTIES,
  createTiles: CREATE_TILES,
};

export default financeDepartment;
