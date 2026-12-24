/**
 * What the shared workspace needs to know about a department.
 *
 * WHY: windows, lists and the Create, Tasks and Settings screens work the same in
 * every department. What differs is listed here, so another department (see
 * src/components/finance/department.js) brings its own list instead of its own
 * copy of those screens.
 *
 *   buildModel     turns the server's answer into what the screens read
 *   forms          every form by id
 *   stepFormOf     which form completes the step a record is at
 *   recordFields   the details shown in a record's window
 *   duties         what each position can do, for Settings & Access
 *   createTiles    what each position can start, for the Create screen
 */
import { buildModel } from './model';
import { FORMS, stepFormOf } from './forms';
import { recordFields } from './recordFields';
import { CREATE_TILES, DUTIES } from './roles';

const riskDepartment = { buildModel, forms: FORMS, stepFormOf, recordFields, duties: DUTIES, createTiles: CREATE_TILES };

export default riskDepartment;
