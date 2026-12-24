/** Follows the work on board from one portal to the next, through the sample data. */
import { createSampleApi } from '../sampleApi';
import { dayFromToday } from '../../../components/risk/rules';

function ship() {
  const apiFor = createSampleApi();
  const read = (role) => apiFor(role).loadWorkspace();
  const find = async (role, id) => (await read(role)).records.find((record) => record.id === id);
  return {
    read,
    find,
    ofWorkflow: async (role, workflow) => (await read(role)).records.filter((record) => record.workflow === workflow),
    fill: (role, form, values, itemId) => apiFor(role).submitForm(form, { values, itemId }),
    act: async (role, form, record, values = {}, action = 'submit') => apiFor(role).submitForm(form, { record, values, action }),
  };
}

const GAS = { oxygen: '20.9', flammable: '0', h2s: '0', co: '0', detectorId: 'GD-01', authorisedBy: 'Chief Engineer', issueChecks: ['x'] };

test('a permit goes to the Safety Officer and back, and is closed after inspection', async () => {
  const { ofWorkflow, find, act } = ship();
  const [permit] = await ofWorkflow('SO', 'WF-PTW');
  await act('SO', 'permit-issue', permit, GAS);
  expect(await find('FTR', permit.id)).toMatchObject({ step: 2, owner: { role: 'FTR' } });
  await act('FTR', 'permit-hand-back', permit, { workDone: 'Bracket fitted' });
  await act('SO', 'permit-close', permit, { inspection: 'Clean' });
  const closed = await find('FTR', permit.id);
  expect(closed).toMatchObject({ status: 'Closed', owner: null });
  // Ticks are not kept as answers, or the next step would find them ticked.
  expect(closed.data.issueChecks).toBeUndefined();
  await expect(act('SO', 'permit-close', permit, { inspection: 'Again' })).rejects.toThrow(/changed in another portal/);
});

test('stopping work takes the permit back and forgets the gas test', async () => {
  const { ofWorkflow, find, act } = ship();
  const [permit] = await ofWorkflow('SO', 'WF-PTW');
  await act('SO', 'permit-issue', permit, GAS);
  await act('SO', 'permit-stop', permit, { stopReason: 'Gas alarm' });
  const stopped = await find('FTR', permit.id);
  expect(stopped).toMatchObject({ step: 0, status: 'Returned', owner: { role: 'FTR' } });
  expect(stopped.data.oxygen).toBeUndefined();
  await act('FTR', 'permit-request', stopped, { ...stopped.data, correction: 'Ventilated' });
  expect(await find('SO', permit.id)).toMatchObject({ step: 1, owner: { role: 'SO' } });
});

test('nobody can use the form of another position', async () => {
  const { ofWorkflow, act, fill } = ship();
  const [permit] = await ofWorkflow('FTR', 'WF-PTW');
  await expect(act('FTR', 'permit-issue', permit, GAS)).rejects.toThrow(/another position/);
  await expect(fill('SO', 'permit-request', {})).rejects.toThrow(/another position/);
});

test('gas is issued to active hot work only', async () => {
  const { ofWorkflow, act, fill, read } = ship();
  const [permit] = await ofWorkflow('SO', 'WF-PTW');
  const full = (await read('WLD')).cylinders.find(({ state }) => state === 'Full');
  await expect(fill('WLD', 'cylinder-issue', { permitId: permit.id }, full.id)).rejects.toThrow(/no longer active/);
  await act('SO', 'permit-issue', permit, GAS);
  expect((await read('WLD')).activeHotWork.map(({ id }) => id)).toContain(permit.id);
  await fill('WLD', 'cylinder-issue', { permitId: permit.id }, full.id);
  expect((await read('WLD')).cylinders.find(({ id }) => id === full.id).state).toBe('In use');
});

test('only the Medic reads medical details; the Safety Officer gets the fitness for duty', async () => {
  const { read, fill } = ship();
  await fill('MED', 'consultation', {
    patient: 'kumar', complaint: 'Burned hand', assessment: 'Second degree', treatment: 'Dressing', medicines: [], witness: '',
    fitness: 'Unfit for duty', days: '2', workRelated: 'Yes', followUpOn: dayFromToday(1),
  });
  const notice = (await read('SO')).records.find(({ workflow, data }) => workflow === 'WF-INJ' && data.patientName === 'Rajesh Kumar');
  expect(notice.data).toMatchObject({ fitness: 'Unfit for duty', days: '2', workRelated: 'Yes' });
  for (const role of ['SO', 'FTR', 'WLD']) {
    // eslint-disable-next-line no-await-in-loop
    const workspace = JSON.stringify(await read(role));
    expect(workspace).not.toMatch(/Burned hand|Second degree|medicalExpiresOn|Laceration/);
  }
});

test('a controlled drug given out is written in the register with its witness', async () => {
  const { read, fill } = ship();
  const drug = (await read('MED')).medicines.find(({ isControlled }) => isControlled);
  const stock = drug.batches.reduce((sum, { quantity }) => sum + quantity, 0);
  await fill('MED', 'consultation', {
    patient: 'kumar', complaint: 'Pain', medicines: [{ medicineId: drug.id, quantity: '1' }], witness: 'andersen',
    fitness: 'Fit for duty', days: '', workRelated: 'No', followUpOn: '',
  });
  expect((await read('MED')).drugMovements[0]).toMatchObject({ medicine: drug.name, change: -1, witness: 'Capt. Lars Andersen', balance: stock - 1 });
});

test('a failed workshop check reaches the Safety Officer, who orders the action and verifies it', async () => {
  const { read, fill, ofWorkflow, act, find } = ship();
  const [item] = (await read('FTR')).workshopEquipment;
  await fill('FTR', 'equipment-check', { result: 'Fail', ticked: [], findings: 'Guard loose' }, item.id);
  const hazard = (await ofWorkflow('SO', 'WF-HAZ')).find(({ data }) => data.what.includes('Guard loose'));
  await act('SO', 'hazard-action', hazard, { action: 'Fit new guard', actionBy: 'chen', targetOn: dayFromToday(2), verification: '' });
  expect(await find('FTR', hazard.id)).toMatchObject({ step: 2, data: { action: 'Fit new guard' } });
  await act('SO', 'hazard-close', hazard, { verification: 'Guard seen' });
  expect((await find('FTR', hazard.id)).status).toBe('Closed');
});

test('an unsafe condition can be closed at once when the fix was verified', async () => {
  const { ofWorkflow, act, find } = ship();
  const [hazard] = await ofWorkflow('SO', 'WF-HAZ');
  await act('SO', 'hazard-action', hazard, { action: '', actionBy: '', targetOn: '', verification: 'Rest adjusted' }, 'close');
  expect((await find('SO', hazard.id)).status).toBe('Closed');
});

test('a job recorded by oneself waits on oneself', async () => {
  const { ofWorkflow, fill } = ship();
  await fill('WLD', 'job-record', { title: 'Weld bracket', area: 'Deck', dueOn: dayFromToday(1), hotWork: 'Yes', instructedBy: 'Bosun' });
  const job = (await ofWorkflow('WLD', 'WF-JOB')).find(({ data }) => data.title === 'Weld bracket');
  expect(job).toMatchObject({ step: 1, owner: { role: 'WLD' } });
});

test('a safety concern to the DPA does not pass the Master', async () => {
  const { ofWorkflow, fill } = ship();
  await fill('WLD', 'qhse-report', { reportType: 'Near miss', happenedOn: dayFromToday(), location: 'Deck', description: 'Slip', about: '' });
  await fill('WLD', 'qhse-report', { reportType: 'Safety concern to the DPA', happenedOn: dayFromToday(), location: 'Deck', description: 'x', about: '' });
  const owners = (await ofWorkflow('WLD', 'WF-QHS')).map(({ data, owner }) => [data.reportType, owner.role]);
  expect(owners).toEqual(expect.arrayContaining([['Near miss', 'MASTER'], ['Safety concern to the DPA', 'DPA']]));
});
