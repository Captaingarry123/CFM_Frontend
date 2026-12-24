/** What the shared workspace needs to know about the crew on board. The parts are explained in ../risk/department.js. */
import { buildOnboardModel } from './model';
import { FORMS, stepFormOf } from './forms';
import { recordFields } from './recordFields';
import { DUTIES } from './roles';

const onboardDepartment = {
  buildModel: buildOnboardModel,
  forms: FORMS,
  stepFormOf,
  recordFields,
  duties: DUTIES,
  createTiles: {}, // no Create screen: every form starts from the screen it belongs to
};

export default onboardDepartment;
