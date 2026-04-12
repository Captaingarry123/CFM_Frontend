/**
 * Client-side mirror of backend alert rules (voyage plan optional).
 * @param {object} part
 * @param {number|undefined} daysToNextPort — omit / undefined → Infinity (no lead-time voyage risk)
 */
export function computeAlertStatus(part, daysToNextPort) {
    const onBoardQty = Number(part.onBoardQty || 0);
    const minStock = Number(part.minStock || 0);
    const leadTimeDays = Number(part.leadTimeDays || 0);
    let dtnp = Infinity;
    if (daysToNextPort !== undefined && daysToNextPort !== null) {
        const n = Number(daysToNextPort);
        if (Number.isFinite(n) && n >= 0) dtnp = n;
    }

    if (onBoardQty === 0) {
        return {
            alertStatus: 'out',
            priority: 'URGENT',
            notifyShore: true,
            autoOrder: part.criticality === 'Critical',
            message: `ZERO STOCK — Immediate reorder: ${part.reorderQty ?? ''} ${part.unit || ''}`.trim()
        };
    }

    if (onBoardQty <= minStock) {
        const leadTimeRisk = leadTimeDays > dtnp;
        return {
            alertStatus: 'low',
            priority: leadTimeRisk ? 'URGENT' : 'NORMAL',
            notifyShore: true,
            autoOrder: false,
            message: `Low stock: ${onBoardQty} remaining (min: ${minStock})`,
            urgencyNote: leadTimeRisk
                ? `Lead time ${leadTimeDays}d > ${dtnp}d to next port`
                : null
        };
    }

    return { alertStatus: 'ok', priority: null, notifyShore: false };
}
