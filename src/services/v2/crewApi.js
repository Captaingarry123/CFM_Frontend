/** Crew service of the new backend (/api/v2/crew). Errors go through to the screen, which shows v2ErrorMessage(err). */
import { apiV2 } from './apiV2Client';

/** Who is signed on now, on the ships the caller may see. Read by heads of department on board and by Crewing. */
export const listCrewOnBoard = () => apiV2.get('/crew/on-board').then((r) => r.data);
