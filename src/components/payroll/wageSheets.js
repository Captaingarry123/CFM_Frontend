/**
 * The monthly wage sheet of a vessel, added up from the wage records of its crew.
 *
 * WHY here: Crewing pays attention to one person at a time, Finance pays one vessel
 * at a time. Finance needs one sheet per vessel and month, and only when every
 * record on it is approved.
 */
import { formatMoney } from '../risk/rules';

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

const allotmentsOf = (record) =>
  amount(record.allotmentLines?.length ? sumOf(record.allotmentLines, (line) => line.amount) : record.allotmentAmount);

const idOf = (record) => record.crewMemberId || record.crew || null;

/**
 * One person on the sheet. Cash is only covered by the wages that are left after
 * other deductions and the allotment; what is above that is a new loan.
 *
 *   carriedOver   the new loan of this month, never negative. It is added back to the
 *                 bank payment (see wagesByBank): their wages did not cover this cash.
 *   loanDeducted  what is taken now for loans of earlier months; part of `deductions`.
 *                 Never more than is left, so the allotment is always paid in full.
 *   loanUnpaid    on the final pay only: what they still owe when they leave.
 *
 * `loan` is { openLoan, signOffOn } from Finance, or undefined.
 */
function crewLine(record, { openLoan, signOffOn } = {}, period = '') {
  const masterCash = cashDrawnBy(record);
  const deductions = amount(record.deductions) - masterCash;
  const allotments = allotmentsOf(record);
  const available = Math.max(0, amount(record.gross) - deductions - allotments);
  const carriedOver = Math.max(0, masterCash - available);
  const loanDeducted = Math.min(amount(openLoan), Math.max(0, available - masterCash));
  const isFinalPay = Boolean(signOffOn) && monthOf(signOffOn) <= period;
  return {
    recordId: record.payrollId || record.id,
    crewId: idOf(record),
    name: record.crewMember,
    rank: record.crewRank,
    grossPay: amount(record.gross),
    deductions: deductions + loanDeducted,
    allotments,
    masterCash,
    carriedOver,
    loanDeducted,
    signOffOn: isFinalPay ? signOffOn : null,
    loanUnpaid: isFinalPay ? amount(openLoan) - loanDeducted + carriedOver : 0,
  };
}

function problemOf(records, currency) {
  if (currency !== 'USD') return `In ${currency}. Finance takes wage sheets in USD`;
  const paid = records.filter(({ status }) => status === 'paid').length;
  if (paid) return `${paid} already marked as paid`;
  const waiting = records.filter(({ status }) => !APPROVED.includes(status)).length;
  if (waiting) return `${waiting} not approved yet`;
  const crew = new Set(records.map((record) => record.crewMemberId || record.crewMember));
  if (crew.size < records.length) return 'Somebody is on the sheet twice';
  // The sheet is paid as one amount, so a minus on one person would come out of the pay of the others.
  const short = records.map((record) => crewLine(record)).find((line) => line.deductions + line.allotments > line.grossPay);
  return short ? `${short.name}: deductions and allotment are more than the wages. Move the rest to next month` : '';
}

/**
 * One sheet per vessel and currency. `problem` says why it cannot be sent, or ''.
 * Cash drawn on board is taken out of the deductions: Finance shows it on its own,
 * compares it with the list the Master signed, and leaves it out of the bank payment.
 * `loans` is [{ crewId, openLoan, signOffOn }]: everybody with an open loan or a sign-off.
 */
export function wageSheetsOf(records, period, loans = []) {
  const loanOf = (record) => loans.find(({ crewId }) => crewId && crewId === idOf(record));
  const groups = new Map();
  records
    .filter((record) => record.vesselName && !LEFT_OUT.includes(record.status))
    .forEach((record) => {
      const key = `${record.vesselName}|${record.currency || 'USD'}`;
      groups.set(key, [...(groups.get(key) || []), record]);
    });

  return [...groups.entries()]
    .map(([key, crewRecords]) => {
      const [vessel, currency] = key.split('|');
      const crew = crewRecords.map((record) => crewLine(record, loanOf(record), period));
      const total = (name) => sumOf(crew, (line) => line[name]);
      return {
        key,
        problem: problemOf(crewRecords, currency),
        sheet: {
          vessel,
          period,
          crew,
          crewCount: crew.length,
          basicWages: sumOf(crewRecords, (record) => record.basicWage),
          allowances: sumOf(crewRecords, (record) => record.allowances),
          overtime: sumOf(crewRecords, (record) => record.overtimeAmount),
          grossPay: total('grossPay'),
          deductions: total('deductions'),
          netPay: total('grossPay') - total('deductions'),
          masterCash: total('masterCash'),
          carriedOver: total('carriedOver'),
          loanDeducted: total('loanDeducted'),
          loanUnpaid: total('loanUnpaid'),
          allotments: total('allotments'),
        },
      };
    })
    .sort((a, b) => a.sheet.vessel.localeCompare(b.sheet.vessel));
}

/** "I. Silva $150, C. Mendes $25" for the people with this amount on the sheet, or ''. */
export const peopleWith = (crew, name) =>
  (crew || []).filter((line) => line[name] > 0).map((line) => `${line.name} ${formatMoney(line[name])}`).join(', ');
