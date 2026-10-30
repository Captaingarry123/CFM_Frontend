/** Demo cabin rows — Master view-only overview (replace with API when live). */

export const OFFICER_CABINS = [
  { cabinNo: 'A-01', deck: 'A Deck', type: 'Master Suite', assignedTo: 'V. Mehta', rank: 'Master', joined: '15 Jan 2026', status: 'occupied' },
  { cabinNo: 'A-02', deck: 'A Deck', type: 'Single Officer', assignedTo: 'S. Raghavan', rank: 'C/O', joined: '10 Mar 2026', status: 'occupied' },
  { cabinNo: 'A-03', deck: 'A Deck', type: 'Single Officer', assignedTo: 'P. Rajendra', rank: 'C/E', joined: '01 Feb 2026', status: 'occupied' },
  { cabinNo: 'B-01', deck: 'B Deck', type: 'Single Officer', assignedTo: 'K. Tanaka', rank: '2/O', joined: '20 Dec 2025', status: 'occupied' },
  { cabinNo: 'B-02', deck: 'B Deck', type: 'Single Officer', assignedTo: 'M. Hassan', rank: '2/E', joined: '01 Jun 2026', status: 'occupied' },
  { cabinNo: 'B-03', deck: 'B Deck', type: 'Single Officer', assignedTo: 'R. Fernandez', rank: '3/O', joined: '15 May 2026', status: 'occupied' },
  { cabinNo: 'B-04', deck: 'B Deck', type: 'Single Officer', assignedTo: 'A. Petrov', rank: '3/E', joined: '28 Nov 2025', status: 'occupied' },
  { cabinNo: 'B-05', deck: 'B Deck', type: 'Single Officer', assignedTo: '—', rank: 'ETO', joined: '—', status: 'vacant' },
];

export const RATING_CABINS = [
  { cabinNo: 'C-01', deck: 'C Deck', type: 'Single Rating', assignedTo: 'B. Osei', rank: 'Bosun', joined: '05 Oct 2025', status: 'occupied' },
  { cabinNo: 'C-02', deck: 'C Deck', type: 'Single Rating', assignedTo: 'Chief Cook', rank: 'Cook', joined: '12 Jan 2026', status: 'occupied' },
  { cabinNo: 'C-03', deck: 'C Deck', type: 'Single Rating', assignedTo: 'Fitter', rank: 'Fitter', joined: '20 Mar 2026', status: 'occupied' },
  { cabinNo: 'D-01', deck: 'D Deck', type: 'Shared (2)', assignedTo: 'AB1, AB2', rank: 'AB', joined: 'Various', status: 'occupied' },
  { cabinNo: 'D-02', deck: 'D Deck', type: 'Shared (2)', assignedTo: 'Oiler1, Oiler2', rank: 'Oiler', joined: 'Various', status: 'occupied' },
  { cabinNo: 'D-03', deck: 'D Deck', type: 'Shared (2)', assignedTo: 'OS1, Wiper', rank: 'OS/Wiper', joined: 'Various', status: 'occupied' },
  { cabinNo: 'D-04', deck: 'D Deck', type: 'Shared (2)', assignedTo: '—', rank: '—', joined: '—', status: 'vacant' },
];

export const SPECIAL_CABINS = [
  { cabinNo: 'A-04', deck: 'A Deck', type: 'Pilot Cabin', purpose: 'Reserved for Pilot / Surveyor / Superintendent', status: 'available' },
  { cabinNo: 'A-05', deck: 'A Deck', type: "Owner's Cabin", purpose: 'Reserved for Owner / Rider / OCIMF Inspector', status: 'available' },
  { cabinNo: 'B-06', deck: 'B Deck', type: 'Hospital', purpose: 'Medical facility — 1 bed, medical chest', status: 'ready' },
];

export const DECK_FILTER_OPTIONS = [
  { value: 'all', label: 'All decks' },
  { value: 'A Deck', label: 'A Deck' },
  { value: 'B Deck', label: 'B Deck' },
  { value: 'C Deck', label: 'C Deck' },
  { value: 'D Deck', label: 'D Deck' },
];

export const STATUS_FILTER_OPTIONS = [
  { value: 'all', label: 'All statuses' },
  { value: 'occupied', label: 'Occupied' },
  { value: 'vacant', label: 'Vacant' },
  { value: 'available', label: 'Available' },
  { value: 'ready', label: 'Ready' },
];
