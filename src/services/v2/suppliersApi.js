/**
 * The company's supplier list (new backend, /api/v2/suppliers).
 *
 * A supplier's status is never sent from here: it only changes when Risk &
 * Compliance decides on a sanctions screening. Every change returns the entry as it is afterwards.
 */
import { apiV2 } from './apiV2Client';

const data = (p) => p.then((r) => r.data);

/** params: { search, status, page, pageSize }. Returns { items, total, page, pageSize, may: { add, edit, screen } } */
export const listSuppliers = (params) => data(apiV2.get('/suppliers', { params }));

/**
 * body: { name, country, supplies?, registrationNo?, contactName?, email?, phone?, confirmedNew? }
 * 409 supplier_exists and supplier_similar carry the entries already on the list in details.matches.
 */
export const addSupplier = (body) => data(apiV2.post('/suppliers', body));

/** body: { reason, confirmedNew?, ...changed fields } */
export const updateSupplier = (id, body) => data(apiV2.patch(`/suppliers/${id}`, body));

/** `id` is the double entry; requests made with it move to `intoId`, which is returned. */
export const mergeSupplier = (id, intoId, reason) => data(apiV2.post(`/suppliers/${id}/merge`, { intoId, reason }));

/** Asks Risk & Compliance to screen the supplier again. */
export const screenSupplier = (id) => data(apiV2.post(`/suppliers/${id}/screen`));
