export const COOK_USER = {
  name: 'Santos, Miguel',
  rank: 'Chief Cook',
  employeeId: 'EMP-PHL-2018-0234',
  nationality: 'Filipino',
  reportDate: '2026-06-19',
};

export const MEAL_OPTIONS = ['Breakfast', 'Lunch', 'Dinner', 'Night Snack'];

export const DASHBOARD_KPIS = [
  { color: 'green', title: "Today's Meals", value: '3', subtitle: 'Breakfast done, Lunch prep, Dinner planned' },
  { color: 'blue', title: 'Crew On Board', value: '22', subtitle: 'All crew accounted for meals' },
  { color: 'amber', title: 'Provisions Status', value: '18 days', subtitle: 'Next provisioning: Shanghai 21-Jun' },
  { color: 'teal', title: 'HACCP Score', value: '96%', subtitle: 'Last audit: 15-Jun-2026' },
  { color: 'red', title: 'Low Stock Items', value: '4', subtitle: 'Fresh veg, eggs, milk, bread flour' },
  { color: 'purple', title: 'Food Waste', value: '2.1 kg', subtitle: 'Daily avg — within MARPOL target' },
];

export const DASHBOARD_MEAL_SCHEDULE = [
  { meal: 'Breakfast', time: '0700-0800', menu: 'Fried rice, eggs, sausage, toast, fruit', specialDiets: 'Halal sausage (2 crew)', status: 'good', statusLabel: 'Served' },
  { meal: 'Lunch', time: '1200-1300', menu: 'Grilled chicken, steamed rice, stir-fry vegetables, soup', specialDiets: 'Vegetarian option (1 crew)', status: 'warning', statusLabel: 'Prep' },
  { meal: 'Dinner', time: '1800-1900', menu: 'Fish fillet, mashed potato, salad, fresh bread', specialDiets: 'No shellfish (1 crew)', status: 'info', statusLabel: 'Planned' },
  { meal: 'Night Snack', time: '2300', menu: 'Sandwiches, fruit, thermos coffee', specialDiets: '—', status: 'info', statusLabel: 'Planned' },
];

export const MENU_WEEKLY_PLAN = [
  { day: 'Mon 16', breakfast: 'Congee, eggs, toast', lunch: 'Beef stew, rice, vegetables', dinner: 'Pasta carbonara, salad', nightSnack: 'Sandwiches' },
  { day: 'Tue 17', breakfast: 'Pancakes, fruit, eggs', lunch: 'Fried chicken, kimchi, rice', dinner: 'Pork chops, potatoes, soup', nightSnack: 'Noodles' },
  { day: 'Wed 18', breakfast: 'Omelette, sausage, toast', lunch: 'Fish curry, steamed rice', dinner: 'BBQ ribs, coleslaw, bread', nightSnack: 'Rice porridge' },
  { day: 'Thu 19', breakfast: 'Fried rice, eggs, sausage', lunch: 'Grilled chicken, stir-fry veg', dinner: 'Fish fillet, mashed potato', nightSnack: 'Sandwiches' },
  { day: 'Fri 20', breakfast: 'French toast, bacon, fruit', lunch: 'Seafood soup, garlic bread', dinner: 'Roast chicken, rice, greens', nightSnack: 'Instant noodles' },
  { day: 'Sat 21', breakfast: 'Full breakfast (Shanghai day)', lunch: 'Bibimbap, soup', dinner: 'Fresh provisions — Chef special', nightSnack: 'Fruit plate' },
  { day: 'Sun 22', breakfast: 'Brunch: waffles, eggs, fruit', lunch: 'Sunday roast, gravy, veg', dinner: 'Adobo, steamed rice', nightSnack: 'Cake + coffee' },
];

export const MEAL_LOG_HISTORY = [
  { date: '19-Jun', meal: 'Breakfast', headcount: '20/22', served: 'Fried rice, eggs, sausage, toast', leftover: '0.3 kg', feedback: 'good', feedbackLabel: 'Good', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', meal: 'Dinner', headcount: '22/22', served: 'BBQ ribs, coleslaw, bread', leftover: '0.5 kg', feedback: 'good', feedbackLabel: 'Excellent', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', meal: 'Lunch', headcount: '21/22', served: 'Fish curry, steamed rice', leftover: '0.8 kg', feedback: 'good', feedbackLabel: 'Good', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', meal: 'Breakfast', headcount: '20/22', served: 'Omelette, sausage, toast', leftover: '0.2 kg', feedback: 'good', feedbackLabel: 'Good', loggedBy: 'C/Cook Santos' },
  { date: '17-Jun', meal: 'Dinner', headcount: '22/22', served: 'Pork chops, potatoes, soup', leftover: '0.3 kg', feedback: 'good', feedbackLabel: 'Good', loggedBy: 'C/Cook Santos' },
];

export const DIETARY_PROFILES = [
  { crewMember: 'Ahmed, Hassan', rank: 'AB', nationality: 'Egyptian', dietType: 'warning', dietLabel: 'Halal', allergies: 'None', religiousCultural: 'Halal meat required', notes: 'No pork, no alcohol in cooking' },
  { crewMember: 'Ali, Mohammed', rank: 'Oiler', nationality: 'Bangladeshi', dietType: 'warning', dietLabel: 'Halal', allergies: 'None', religiousCultural: 'Halal meat required', notes: 'Prefers spicy food' },
  { crewMember: 'Kowalski, Piotr', rank: 'ETO', nationality: 'Polish', dietType: 'good', dietLabel: 'Vegetarian', allergies: 'None', religiousCultural: '—', notes: 'Lacto-ovo vegetarian' },
  { crewMember: 'Yamamoto, Kenji', rank: '3/O', nationality: 'Japanese', dietType: 'Regular', allergies: 'danger', allergyLabel: 'Shellfish', religiousCultural: '—', notes: 'Severe allergy — no cross-contamination' },
  { crewMember: 'Petrov, Alexei', rank: 'C/E', nationality: 'Russian', dietType: 'Regular', allergies: 'Lactose intolerant', religiousCultural: '—', notes: 'No milk-based sauces, use alternatives' },
  { crewMember: 'Garcia, Jose', rank: 'Steward', nationality: 'Filipino', dietType: 'Regular', allergies: 'None', religiousCultural: '—', notes: '—' },
  { crewMember: 'Reyes, Marco', rank: 'Messman', nationality: 'Filipino', dietType: 'Regular', allergies: 'None', religiousCultural: '—', notes: '—' },
];

export const DIETARY_SUMMARY_KPIS = [
  { color: 'amber', title: 'Halal Required', value: '2', subtitle: 'Ahmed (AB), Ali (Oiler)' },
  { color: 'green', title: 'Vegetarian', value: '1', subtitle: 'Kowalski (ETO)' },
  { color: 'red', title: 'Allergies', value: '2', subtitle: 'Shellfish (1), Lactose (1)' },
  { color: 'blue', title: 'Regular Diet', value: '17', subtitle: 'No restrictions' },
];

export const INVENTORY_DRY_STORE = [
  { item: 'Rice (long grain)', currentStock: 120, unit: 'kg', minLevel: 50, daysLeft: 28, status: 'good', statusLabel: 'OK' },
  { item: 'Flour (bread)', currentStock: 8, unit: 'kg', minLevel: 15, daysLeft: 4, status: 'danger', statusLabel: 'Low' },
  { item: 'Pasta', currentStock: 35, unit: 'kg', minLevel: 15, daysLeft: 18, status: 'good', statusLabel: 'OK' },
  { item: 'Cooking oil', currentStock: 25, unit: 'ltr', minLevel: 10, daysLeft: 14, status: 'good', statusLabel: 'OK' },
  { item: 'Sugar', currentStock: 18, unit: 'kg', minLevel: 10, daysLeft: 22, status: 'good', statusLabel: 'OK' },
  { item: 'Canned goods (assorted)', currentStock: 45, unit: 'tins', minLevel: 20, daysLeft: 30, status: 'good', statusLabel: 'OK' },
];

export const INVENTORY_COLD_STORE = [
  { item: 'Fresh vegetables (mixed)', current: 12, unit: 'kg', min: 20, daysLeft: 2, status: 'danger', statusLabel: 'Low' },
  { item: 'Eggs', current: 30, unit: 'pcs', min: 60, daysLeft: 2, status: 'danger', statusLabel: 'Low' },
  { item: 'Milk (UHT)', current: 4, unit: 'ltr', min: 10, daysLeft: 3, status: 'danger', statusLabel: 'Low' },
  { item: 'Cheese', current: 3, unit: 'kg', min: 2, daysLeft: 7, status: 'good', statusLabel: 'OK' },
  { item: 'Fresh fruit', current: 15, unit: 'kg', min: 10, daysLeft: 5, status: 'warning', statusLabel: 'Watch' },
];

export const INVENTORY_FROZEN_STORE = [
  { item: 'Chicken (whole/portions)', current: 40, unit: 'kg', min: 15, daysLeft: 20, status: 'good', statusLabel: 'OK' },
  { item: 'Beef', current: 25, unit: 'kg', min: 10, daysLeft: 15, status: 'good', statusLabel: 'OK' },
  { item: 'Pork', current: 20, unit: 'kg', min: 10, daysLeft: 14, status: 'good', statusLabel: 'OK' },
  { item: 'Fish (fillet)', current: 18, unit: 'kg', min: 8, daysLeft: 12, status: 'good', statusLabel: 'OK' },
  { item: 'Frozen vegetables', current: 15, unit: 'kg', min: 8, daysLeft: 10, status: 'good', statusLabel: 'OK' },
];

export const TEMP_LOG_HISTORY = [
  { date: '19-Jun', time: '0600', fridge1: '3.2°C', fridge2: '2.8°C', freezer1: '-19.5°C', freezer2: '-18.2°C', dryStore: '22.1°C', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', time: '1800', fridge1: '3.0°C', fridge2: '2.9°C', freezer1: '-19.1°C', freezer2: '-18.5°C', dryStore: '22.4°C', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', time: '0600', fridge1: '3.1°C', fridge2: '2.7°C', freezer1: '-19.3°C', freezer2: '-18.0°C', dryStore: '21.8°C', loggedBy: 'C/Cook Santos' },
  { date: '17-Jun', time: '1800', fridge1: '3.3°C', fridge2: '3.0°C', freezer1: '-18.9°C', freezer2: '-18.4°C', dryStore: '22.0°C', loggedBy: 'Messman Reyes' },
];

export const PROVISION_REQUESTS = [
  { reqNo: 'PROV-026-018', date: '18-Jun-2026', port: 'Shanghai', items: '42 items', estCost: '$3,850', status: 'warning', statusLabel: 'Pending Master', action: 'View' },
  { reqNo: 'PROV-026-017', date: '10-Jun-2026', port: 'Busan', items: '38 items', estCost: '$3,200', status: 'good', statusLabel: 'Delivered', action: 'View' },
  { reqNo: 'PROV-026-016', date: '01-Jun-2026', port: 'Kobe', items: '35 items', estCost: '$2,980', status: 'good', statusLabel: 'Delivered', action: 'View' },
];

export const HACCP_CHECKLIST_ITEMS = [
  'All work surfaces cleaned and sanitized',
  'Cutting boards washed (color-coded: red=meat, green=veg, blue=fish)',
  'Knife set cleaned and stored properly',
  'Floor swept and mopped (non-slip mats in place)',
  'Hand wash station: soap, sanitizer, paper towels stocked',
  'Fridge/freezer temperatures checked and logged',
  'Food stored with dates — FIFO (First In First Out) confirmed',
  'Raw and cooked food stored separately',
  'Pest traps inspected — no signs of infestation',
  'Fire extinguisher (galley) — checked and accessible',
  'Grease trap cleaned',
  'Galley ventilation operational',
  'Staff uniforms: clean aprons, hairnets, gloves available',
  'Mess room tables and chairs wiped down',
];

export const HACCP_COMPLIANCE_KPIS = [
  { color: 'green', title: 'Current HACCP Score', value: '96%', subtitle: 'Target: 95%+' },
  { color: 'green', title: 'Consecutive Compliant Days', value: '28', subtitle: 'Last non-compliance: 22-May' },
  { color: 'blue', title: 'Last Inspection', value: '15-Jun', subtitle: 'By C/O — passed' },
  { color: 'teal', title: 'Next Inspection Due', value: '29-Jun', subtitle: 'Monthly HACCP audit' },
];

export const HACCP_COMPLIANCE_HISTORY = [
  { date: '18-Jun', checklistItems: '14/14', completed: 14, score: 'good', scoreLabel: '100%', by: 'C/Cook Santos', notes: 'All items compliant' },
  { date: '17-Jun', checklistItems: '14/14', completed: 13, score: 'good', scoreLabel: '93%', by: 'C/Cook Santos', notes: 'Grease trap delayed — done by 1000' },
  { date: '16-Jun', checklistItems: '14/14', completed: 14, score: 'good', scoreLabel: '100%', by: 'C/Cook Santos', notes: 'All items compliant' },
  { date: '15-Jun', checklistItems: '14/14', completed: 14, score: 'good', scoreLabel: '100%', by: 'C/Cook Santos', notes: 'C/O inspection — passed' },
];

export const HACCP_EQUIPMENT = [
  { equipment: 'Gas Range (4 burner)', location: 'Main Galley', lastService: '01-Jun-2026', nextService: '01-Sep-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Deep Fryer', location: 'Main Galley', lastService: '01-Jun-2026', nextService: '01-Sep-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Oven', location: 'Main Galley', lastService: '01-Jun-2026', nextService: '01-Sep-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Fridge #1', location: 'Cold Store', lastService: '15-May-2026', nextService: '15-Aug-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Fridge #2', location: 'Cold Store', lastService: '15-May-2026', nextService: '15-Aug-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Freezer #1', location: 'Frozen Store', lastService: '15-May-2026', nextService: '15-Aug-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Freezer #2', location: 'Frozen Store', lastService: '15-May-2026', nextService: '15-Aug-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Dishwasher', location: 'Scullery', lastService: '01-Jun-2026', nextService: '01-Sep-2026', status: 'warning', statusLabel: 'Noisy' },
  { equipment: 'Meat Slicer', location: 'Main Galley', lastService: '01-Jun-2026', nextService: '01-Sep-2026', status: 'good', statusLabel: 'OK' },
  { equipment: 'Fire Suppression System', location: 'Above Range', lastService: '01-Mar-2026', nextService: '01-Sep-2026', status: 'good', statusLabel: 'OK' },
];

export const WASTE_KPIS = [
  { color: 'green', title: "Today's Waste", value: '2.1 kg', subtitle: 'Within daily target (3 kg)' },
  { color: 'blue', title: 'Weekly Average', value: '2.4 kg/day', subtitle: 'Week 25 running average' },
  { color: 'teal', title: 'Monthly Total', value: '48 kg', subtitle: 'Jun 2026 (1-19)' },
  { color: 'amber', title: 'Current Zone', value: 'Open Sea', subtitle: 'East China Sea — discharge permitted' },
];

export const WASTE_TRACKER = [
  { date: '19-Jun', meal: 'Breakfast', foodWasteKg: 0.3, type: 'Prep waste', disposalMethod: 'Stored — awaiting discharge', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', meal: 'Dinner', foodWasteKg: 0.5, type: 'Leftover food', disposalMethod: 'Discharged >12nm (ground)', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', meal: 'Lunch', foodWasteKg: 0.8, type: 'Prep waste + leftover', disposalMethod: 'Discharged >12nm (ground)', loggedBy: 'C/Cook Santos' },
  { date: '18-Jun', meal: 'Breakfast', foodWasteKg: 0.2, type: 'Prep waste', disposalMethod: 'Discharged >12nm (ground)', loggedBy: 'C/Cook Santos' },
  { date: '17-Jun', meal: 'Dinner', foodWasteKg: 0.3, type: 'Leftover food', disposalMethod: 'Discharged >12nm', loggedBy: 'C/Cook Santos' },
];

export const STAFF_ROSTER = [
  { name: 'Santos, Miguel', rank: 'Chief Cook', nationality: 'Filipino', dutyHours: '0500-1900', todaysTask: 'All meals — cooking, menu oversight', status: 'good', statusLabel: 'On Duty', highlight: true },
  { name: 'Garcia, Jose', rank: 'Steward', nationality: 'Filipino', dutyHours: '0600-1800', todaysTask: 'Mess room service, officer cabins, laundry', status: 'good', statusLabel: 'On Duty' },
  { name: 'Reyes, Marco', rank: 'Messman', nationality: 'Filipino', dutyHours: '0600-1800', todaysTask: 'Dish washing, galley cleaning, stores assist', status: 'good', statusLabel: 'On Duty' },
];

export const OPEN_DEFICIENCIES = [
  { id: 'DEF-G-012', date: '17-Jun', location: 'Scullery', description: 'Dishwasher making unusual noise — vibration when running', severity: 'warning', severityLabel: 'Medium', status: 'warning', statusLabel: 'Reported' },
  { id: 'DEF-G-011', date: '10-Jun', location: 'Mess Room', description: 'Air conditioning vent — weak airflow, possible filter block', severity: 'info', severityLabel: 'Low', status: 'good', statusLabel: 'Fixed' },
];

export const RECENT_INCIDENTS = [
  { id: 'INC-G-003', date: '12-Jun', type: 'warning', typeLabel: 'Near Miss', description: 'Oil splash from deep fryer — no injury, grease guard was in place', injury: 'None', status: 'good', statusLabel: 'Closed' },
  { id: 'INC-G-002', date: '28-May', type: 'danger', typeLabel: 'Minor Injury', description: 'Messman Reyes — small cut on left hand while slicing vegetables', injury: 'Minor cut', status: 'good', statusLabel: 'Closed' },
];

export const CERTIFICATES = [
  { name: "Ship's Cook Certificate", number: 'PHL-COOK-2018-3421', issued: '15-Mar-2018', expires: '—', authority: 'MARINA, Philippines', status: 'good', statusLabel: 'No Expiry', highlight: true },
  { name: 'STCW Basic Safety Training', number: 'BST-PHL-2020-8812', issued: '10-Jan-2020', expires: '10-Jan-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Food Safety & Hygiene (HACCP)', number: 'HACCP-2023-1104', issued: '20-Jun-2023', expires: '20-Jun-2028', authority: 'DNV Maritime Academy', status: 'good', statusLabel: 'Valid' },
  { name: 'Proficiency in Survival Craft', number: 'PSC-PHL-2020-4456', issued: '25-Jan-2020', expires: '25-Jan-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Advanced Fire Fighting', number: 'AFF-PHL-2020-5567', issued: '10-Feb-2020', expires: '10-Feb-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Medical First Aid', number: 'MFA-PHL-2020-6678', issued: '01-Mar-2020', expires: '01-Mar-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Security Awareness (ISPS)', number: 'ISPS-PHL-2020-7789', issued: '15-Mar-2020', expires: '15-Mar-2025', authority: 'MARINA, Philippines', status: 'danger', statusLabel: 'Expired' },
  { name: 'Panama Endorsement', number: 'PAN-R-2024-9923', issued: '01-Jul-2024', expires: '01-Jul-2029', authority: 'Panama Maritime Auth', status: 'good', statusLabel: 'Valid' },
];

export const EMERGENCY_KPIS = [
  { color: 'red', title: 'Fire — Galley', icon: 'fa-solid fa-fire', subtitle: 'Shut gas, activate suppression, evacuate' },
  { color: 'amber', title: 'Abandon Ship', icon: 'fa-solid fa-life-ring', subtitle: 'Lifeboat No.2 — crew' },
  { color: 'blue', title: 'General Emergency', icon: 'fa-solid fa-kit-medical', subtitle: 'First aid team support' },
];

export const EMERGENCY_DUTIES = [
  { emergency: 'Fire — Galley', station: 'Main Galley', duty: 'Shut off gas supply, close fire dampers, use galley fire extinguisher (CO2). If fire spreads, activate fixed suppression system and evacuate.', firstAction: 'Gas shut-off valve (port bulkhead)' },
  { emergency: 'Fire — Elsewhere', station: 'Muster Station', duty: 'Report to muster station after securing galley. Stand by as stretcher party member.', firstAction: 'Secure galley, bring first aid kit' },
  { emergency: 'Abandon Ship', station: 'Lifeboat No.2', duty: 'Bring emergency rations from galley (water, biscuits). Assist with embarkation.', firstAction: 'Grab emergency food box (pantry shelf)' },
  { emergency: 'Man Overboard', station: 'Muster Station', duty: 'Stand by for head count. Prepare hot drinks for survivor recovery.', firstAction: 'Report to muster station' },
];

export const GALLEY_SHUTDOWN_CHECKLIST = [
  'Shut off main gas valve (port bulkhead, marked red)',
  'Turn off all burners and oven',
  'Close galley fire dampers (ventilation duct)',
  'Switch off deep fryer',
  'Close galley door — proceed to muster station',
];

export const EMERGENCY_CONTACTS = [
  { contact: 'Bridge (OOW)', howToReach: 'CH 1 / Phone 101' },
  { contact: 'Master — Capt. Anderson', howToReach: 'Phone 100 / Cabin 1-01' },
  { contact: 'C/O — Chief Officer', howToReach: 'Phone 301 / Cabin 2-01' },
  { contact: 'C/E — Chief Engineer', howToReach: 'Phone 200 / Cabin 2-05' },
];

export const AI_ALERTS = [
  { time: '19-Jun 06:00', level: 'danger', levelLabel: 'Critical', message: '5 STCW certificates expired:', detail: 'BST, PSC, AFF, MFA, ISPS all expired early 2025. Flag to Master and company HR for renewal at next crew change.' },
  { time: '19-Jun 05:30', level: 'warning', levelLabel: 'Warning', message: 'Low stock alert:', detail: 'Fresh vegetables (2 days), eggs (2 days), milk (3 days), bread flour (4 days). Submit provision order to Master before 20-Jun 1200.' },
  { time: '19-Jun 05:00', level: 'info', levelLabel: 'Reminder', message: 'Shanghai arrival 21-Jun:', detail: 'Prepare detailed provision order. Coordinate with agent for Halal meat supplier. Check if fresh produce market available near port.' },
  { time: '18-Jun 18:00', level: 'info', levelLabel: 'Info', message: 'Weekly food waste:', detail: '2.4 kg/day average — within MARPOL target (3 kg). Good job on waste reduction.' },
  { time: '18-Jun 06:00', level: 'warning', levelLabel: 'Warning', message: 'Dishwasher DEF-G-012:', detail: 'Reported unusual noise. C/E team scheduled repair for Shanghai alongside. Use manual washing until fixed.' },
  { time: '17-Jun 12:00', level: 'info', levelLabel: 'Info', message: 'Crew feedback:', detail: 'BBQ ribs dinner rated "Excellent" by crew. Consider adding to regular rotation.' },
];

export const NOTIFICATION_SETTINGS = [
  'Provision low stock alerts',
  'Temperature exceedance alarms',
  'HACCP inspection reminders',
  'Certificate expiry warnings (90 days)',
  'Menu approval notifications',
  'Food waste target alerts',
  'MARPOL zone change alerts',
];

export const VIEW_ORDER_ITEMS = [
  { category: 'Fresh Vegetables', items: 'Mixed seasonal', qty: '80 kg', estCost: '$320' },
  { category: 'Fresh Fruit', items: 'Assorted', qty: '40 kg', estCost: '$200' },
  { category: 'Eggs', items: 'Chicken eggs', qty: '300 pcs', estCost: '$90' },
  { category: 'Milk (UHT)', items: 'Full cream', qty: '30 ltr', estCost: '$60' },
  { category: 'Chicken', items: 'Whole & portions', qty: '30 kg', estCost: '$240' },
  { category: 'Beef', items: 'Assorted cuts', qty: '20 kg', estCost: '$400' },
  { category: 'Pork', items: 'Chops & mince', qty: '15 kg', estCost: '$180' },
  { category: 'Fish/Seafood', items: 'Fillet & prawns', qty: '15 kg', estCost: '$300' },
  { category: 'Halal Meat', items: 'Chicken & beef', qty: '8 kg', estCost: '$120' },
  { category: 'Flour', items: 'Bread flour', qty: '20 kg', estCost: '$30' },
  { category: 'Dry Goods', items: 'Oil, sugar, pasta, cans', qty: 'Assorted', estCost: '$350' },
  { category: 'Spices & Condiments', items: 'Soy sauce, fish sauce, etc.', qty: 'Assorted', estCost: '$80' },
];
