import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { FormModal } from "../components/FormModal";
import { DataService } from "../shared/services/DataService";
import { L1_FORMS } from "../portals/l1_assistant/forms";

jest.mock("../shared/services/DataService", () => ({
  DataService: {
    getRecord: jest.fn(), act: jest.fn(), saveDraft: jest.fn(),
    createRecord: jest.fn(() => ({ id: 'NEW-1' })),
    isOpen: jest.fn(() => true), roleAt: jest.fn(() => 'SA'),
  },
}));

beforeEach(() => {
  jest.clearAllMocks();
  DataService.getRecord.mockReturnValue(null);
});

const show = (formConfig) => {
  const props = { formConfig, onClose: jest.fn(), onToast: jest.fn() };
  render(<FormModal {...props} />);
  return props;
};

test('resolution requires decision and instructions but Return requires only its reason', async () => {
  DataService.getRecord.mockReturnValue({ id: 'ESC-1', wf: 'WF-ESC', idx: 2, title: 'Test', data: {} });
  const props = { formConfig: L1_FORMS['f-esc-resolve'], recordId: 'ESC-1', onClose: jest.fn(), onToast: jest.fn() };
  render(<FormModal {...props} />);
  fireEvent.click(screen.getByRole('button', { name: 'Resolve' }));
  expect(DataService.act).not.toHaveBeenCalled();
  expect(screen.getAllByRole('alert')).toHaveLength(2);
  fireEvent.click(screen.getByRole('button', { name: 'Return to raiser' }));
  expect(DataService.act).not.toHaveBeenCalled();
  fireEvent.change(screen.getByLabelText(/Reason for Return/), { target: { value: 'Need clarification' } });
  fireEvent.click(screen.getByRole('button', { name: 'Return to raiser' }));
  await waitFor(() => expect(DataService.act).toHaveBeenCalledWith('ESC-1', 'return', 'Return to raiser', expect.objectContaining({ reason: 'Need clarification' }), 'SA', props.formConfig));
});

test('empty checkbox selections fail required validation, while drafts bypass it', async () => {
  DataService.saveDraft.mockReturnValue({ id: 'DRAFT-1' });
  show({ title: 'Checklist', prefix: 'REC', sections: [{ f: [{ l: 'Choices', k: 'choices', t: 'check', o: ['A'], req: 1 }] }] });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  expect(DataService.createRecord).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Save Draft' }));
  await waitFor(() => expect(DataService.saveDraft).toHaveBeenCalled());
});

test('attachments preview and save their bytes even when Save is clicked during reading', async () => {
  show({ title: 'Upload', prefix: 'REC', sections: [{ f: [{ l: 'Evidence', k: 'evidence', t: 'file', req: 1 }] }] });
  const file = new File(['image bytes'], 'photo.png', { type: 'image/png' });
  fireEvent.change(screen.getByLabelText('Evidence *'), { target: { files: [file] } });
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  await waitFor(() => expect(DataService.createRecord).toHaveBeenCalled());
  const values = DataService.createRecord.mock.calls[0][1];
  expect(values.evidence).toEqual(['photo.png']);
  expect(values._attachments.evidence.files[0]).toEqual(expect.objectContaining({ name: 'photo.png', type: 'image/png', url: expect.stringMatching(/^data:image\/png;base64,/) }));
  expect(screen.getByAltText('photo.png')).toBeTruthy();
});

test('large attachments keep metadata and clearly indicate the demo limit', async () => {
  show({ title: 'Upload', prefix: 'REC', sections: [{ f: [{ l: 'Evidence', k: 'evidence', t: 'file' }] }] });
  const file = new File([new Uint8Array(351 * 1024)], 'large.pdf', { type: 'application/pdf' });
  fireEvent.change(screen.getByLabelText('Evidence'), { target: { files: [file] } });
  await screen.findByText('Filename only (over 350 KB demo limit)');
  fireEvent.click(screen.getByRole('button', { name: 'Submit' }));
  await waitFor(() => expect(DataService.createRecord).toHaveBeenCalled());
  expect(DataService.createRecord.mock.calls[0][1]._attachments.evidence.files[0].url).toBeNull();
});
