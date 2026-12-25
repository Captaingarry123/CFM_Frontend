import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Toaster } from 'react-hot-toast';
import FormDialogHost from '../FormDialogHost';
import { FORM_DIALOGS, FORM_EXTRAS, openForm } from '../formDialogs';
import { answerUnsavedClick, MODAL_FORMS, warnBeforeTyping } from '../../../pages/vessel/crewPortals/shared/unsavedForms';
import { validateForm } from '../../../pages/technical/shared/unsavedForms';
import { clearSession, setSession } from '../../../services/v2/apiV2Client';
import { listFormTemplates } from '../../../services/v2/formsApi';
import { getMyVessels } from '../../../services/v2/managementApi';

jest.mock('../../../services/v2/formsApi');
jest.mock('../../../services/v2/managementApi');

const template = (starterKey, title) => ({
  id: starterKey, starterKey, title, version: { fields: [{ key: 'work', label: `Question of ${title}`, type: 'text', required: true }] },
});

beforeEach(() => {
  jest.resetAllMocks();
  window.matchMedia = () => ({ matches: true }); // jsdom has none; the messages ask for it
  getMyVessels.mockResolvedValue({ items: [{ id: 'v1', name: 'MV Test', code: 'TST' }] });
  setSession('token', { id: 'u1', fullName: 'Ben Roy' });
});
afterEach(clearSession);

const open = (name) => {
  render(<><Toaster /><FormDialogHost /></>);
  act(() => openForm(name));
};

test('asks which permit when the position may fill in more than one', async () => {
  listFormTemplates.mockResolvedValue({ items: [template('permit-general', 'Working aloft'), template('permit-hot-work', 'Hot work'), template('noon-report', 'Noon')] });
  open('permit');
  expect(await screen.findByText('Which form')).toBeInTheDocument();
  expect(screen.queryByText(/Question of/)).not.toBeInTheDocument();
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'permit-general' } });
  expect(await screen.findByLabelText('Question of Working aloft')).toBeInTheDocument();
});

test('opens the only form at once, with its note', async () => {
  listFormTemplates.mockResolvedValue({ items: [template('oil-record-entry', 'Oil record')] });
  open('oilRecord');
  expect(await screen.findByLabelText('Question of Oil record')).toBeInTheDocument();
  expect(screen.getByText(/does not replace the Oil Record Book/)).toBeInTheDocument();
});

test('tells the Master who fills in a permit', async () => {
  listFormTemplates.mockResolvedValue({ items: [] });
  open('permit');
  expect(await screen.findByText(/The officer in charge of the work fills in the permit/)).toBeInTheDocument();
});

test('every name used in the ship portals and every extra belongs to a form', () => {
  Object.values(MODAL_FORMS).forEach((name) => expect(FORM_DIALOGS).toHaveProperty(name));
  const keys = Object.values(FORM_DIALOGS).flatMap((f) => f.starterKeys);
  Object.keys(FORM_EXTRAS).forEach((key) => expect(keys).toContain(key));
});

describe('a button with nothing behind it', () => {
  const draw = (html, screenId) => {
    const onClick = (e) => answerUnsavedClick(e.target, screenId);
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    render(<><Toaster /><FormDialogHost /><div className="crew-portal se-shell" onClick={onClick}>{html}</div></>);
  };
  const button = (label, extra = 'btn-primary') => <div className="form-actions"><button type="button" className={`btn ${extra}`}>{label}</button></div>;

  test('says so, and opens the form that saves', async () => {
    listFormTemplates.mockResolvedValue({ items: [template('oil-record-entry', 'Oil record')] });
    draw(button('Save ORB Entry'), 's-marpol');
    fireEvent.click(screen.getByText('Save ORB Entry'));
    expect(await screen.findByText(/^Not saved\./)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Open the form that saves/ }));
    expect(await screen.findByLabelText('Question of Oil record')).toBeInTheDocument();
  });

  test('an emergency button never lets somebody think help is coming', async () => {
    draw(<div className="modal" id="m-emergency">{button('Send alert', 'btn-danger')}</div>, 's-dash');
    fireEvent.click(screen.getByText('Send alert'));
    expect(await screen.findByText(/Nobody was alerted/)).toBeInTheDocument();
  });

  test('stays quiet on Close, and on screens that save themselves', async () => {
    draw(<>{button('Close')}{button('Upload', 'btn-outline')}<div data-saves>{button('Save it')}</div></>, 's-ptw');
    ['Close', 'Upload', 'Save it'].forEach((label) => fireEvent.click(screen.getByText(label)));
    await waitFor(() => expect(screen.queryAllByRole('alert').filter((x) => /Save it/.test(x.textContent))).toHaveLength(0));
  });

  test('warns once when somebody starts to type', async () => {
    const stop = warnBeforeTyping('s-ptw');
    draw(<div className="form-group"><input aria-label="Location" /></div>, 's-ptw');
    fireEvent.input(screen.getByLabelText('Location'), { target: { value: 'E' } });
    expect(await screen.findByText(/does not save what you type/)).toBeInTheDocument();
    stop();
  });

  test('in the technical portals the window stays open, and money goes to Spending Requests', async () => {
    render(<Toaster />);
    let closes;
    act(() => { closes = validateForm('form-pe-purchase-req'); });
    expect(closes).toBe(false);
    expect(await screen.findByText(/use Spending Requests in the menu/)).toBeInTheDocument();
  });
});
