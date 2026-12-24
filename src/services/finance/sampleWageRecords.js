/** Fictional wage records as Crewing keeps them, for the preview only: one vessel ready to send, one still waiting for an approval. */
import { CASH_ADVANCE } from '../../components/payroll/wageSheets';

const CREW = [
  // vessel, crew id, name, rank, basic, overtime, deduction, cash advance, allotment, status
  ['MV Orient Harvest', 'crew-023', 'N. Ferrer', 'Chief Officer', 5200, 0, 120, 300, 3000, 'approved'],
  ['MV Orient Harvest', 'crew-024', 'O. Ramos', '2nd Engineer', 4600, 0, 90, 250, 2800, 'approved'],
  ['MV Orient Harvest', 'crew-025', 'I. Silva', 'Bosun', 1900, 520, 40, 200, 1200, 'approved'],
  ['MV Orient Harvest', 'crew-026', 'C. Mendes', 'AB', 1500, 610, 35, 200, 1900, 'approved'],
  ['MV Bengal Trader', 'crew-027', 'H. Das', 'Chief Engineer', 6100, 0, 150, 300, 4000, 'approved'],
  ['MV Bengal Trader', 'crew-028', 'G. Costa', 'Cook', 1450, 380, 30, 150, 900, 'pending_approval'],
];

export async function sampleWageRecords(period) {
  return CREW.map(([vesselName, crewMemberId, crewMember, crewRank, basicWage, overtimeAmount, deduction, advance, allotmentAmount, status], index) => ({
    id: `WAGE-${index + 1}`,
    kind: 'wage',
    vesselName,
    crewMemberId,
    crewMember,
    crewRank,
    period,
    currency: 'USD',
    basicWage,
    overtimeAmount,
    gross: basicWage + overtimeAmount,
    deductions: deduction + advance,
    deductionLines: [
      { type: 'Provident fund', amount: deduction },
      { type: CASH_ADVANCE, amount: advance },
    ],
    allotmentAmount,
    status,
  }));
}
