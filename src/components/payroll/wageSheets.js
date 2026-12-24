/**
 * The monthly wage sheet of a vessel, added up from the wage records of its crew.
 *
 * WHY here: Crewing pays attention to one person at a time, Finance pays one vessel
 * at a time. Finance needs one sheet per vessel and month, and only when every
 * record on it is approved.
 */
/** "2026-12" from any way a period was written. */
export function monthOf(period) {
  const value = String(period || '').trim();
  if (/^\d{4}-\d{2}/.test(value)) return value.slice(0, 7);
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return `${parsed.getFullYear()}-${String(parsed.getMonth() + 1).padStart(2, '0')}`;
}

const amount = (value) => Number(value) || 0;
const sumOf = (list, read) => list.reduce((total, item) => total + amount(read(item)), 0);

/** Offered in the deductions of a wage entry, so advances are written the same way by everyone. */
export const CASH_ADVANCE = 'Cash advance on board';
const isCashAdvance = ({ type }) => /cash|advance/i.test(type || '');

const LEFT_OUT = ['rejected', 'cancelled'];
const APPROVED = ['approved', 'processed'];

const cashDrawnBy = (record) => sumOf((record.deductionLines || []).filter(isCashAdvance), (line) => line.amount);

function problemOf(records, currency) {
  if (currency !== 'USD') return `In ${currency}. Finance takes wage sheets in USD`;
  const paid = records.filter(({ status }) => status === 'paid').length;
  if (paid) return `${paid} already marked as paid`;
  const waiting = records.filter(({ status }) => !APPROVED.includes(status)).length;
  if (waiting) return `${waiting} not approved yet`;
  const overdrawn = records.find((record) => amount(record.deductions) > amount(record.gross));
  if (overdrawn) return `${overdrawn.crewMember}: deductions are more than the wages. Move the rest to next month`;
  const crew = new Set(records.map((record) => record.crewMemberId || record.crewMember));
  return crew.size < records.length ? 'Somebody is on the sheet twice' : '';
}

/**
 * One sheet per vessel and currency. `problem` says why it cannot be sent, or ''.
 * Cash drawn on board is taken out of the deductions: Finance shows it on its own,
 * compares it with the list the Master signed, and leaves it out of the bank payment.
 */
export function wageSheetsOf(records, period) {
  const groups = new Map();
  records
    .filter((record) => record.vesselName && !LEFT_OUT.includes(record.status))
    .forEach((record) => {
      const key = `${record.vesselName}|${record.currency || 'USD'}`;
      groups.set(key, [...(groups.get(key) || []), record]);
    });

  return [...groups.entries()]
    .map(([key, crew]) => {
      const [vessel, currency] = key.split('|');
      const masterCash = sumOf(crew, cashDrawnBy);
      const grossPay = sumOf(crew, (record) => record.gross);
      const deductions = sumOf(crew, (record) => record.deductions) - masterCash;
      return {
        key,
        problem: problemOf(crew, currency),
        sheet: {
          vessel,
          period,
          recordIds: crew.map((record) => record.payrollId || record.id),
          crewCount: crew.length,
          basicWages: sumOf(crew, (record) => record.basicWage),
          allowances: sumOf(crew, (record) => record.allowances),
          overtime: sumOf(crew, (record) => record.overtimeAmount),
          grossPay,
          deductions,
          netPay: grossPay - deductions,
          masterCash,
          allotments: sumOf(crew, (record) =>
            record.allotmentLines?.length ? sumOf(record.allotmentLines, (line) => line.amount) : record.allotmentAmount
          ),
        },
      };
    })
    .sort((a, b) => a.sheet.vessel.localeCompare(b.sheet.vessel));
}
