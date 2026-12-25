import React, { useState } from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { apiV2 } from '../../../services/v2/apiV2Client';
import { downloadFile, problemWith, uploadFile } from '../../../services/v2/filesApi';
import FileField from '../FileField';
import FileLinks from '../FileLinks';

const pdf = (name = 'report.pdf') => new File(['%PDF-'], name, { type: 'application/pdf' });
const refusal = (message) => ({ response: { status: 400, data: { message } } });

let post;
beforeEach(() => {
  post = jest.spyOn(apiV2, 'post');
});
afterEach(() => jest.restoreAllMocks());

function Form({ onBusy }) {
  const [files, setFiles] = useState([]);
  return (
    <>
      <label htmlFor="f">Report</label>
      <FileField id="f" value={files} onChange={setFiles} onBusy={onBusy} />
      <output>{JSON.stringify(files)}</output>
    </>
  );
}
const choose = (...files) => fireEvent.change(screen.getByLabelText('Report'), { target: { files } });
const held = () => JSON.parse(screen.getByRole('status').textContent);

test('the name is sent encoded, with no time limit', async () => {
  post.mockResolvedValue({ data: { id: '1', name: 'Zertifikat ü.pdf', size: 5 } });
  expect(await uploadFile(pdf('Zertifikat ü.pdf'))).toEqual({ id: '1', name: 'Zertifikat ü.pdf' });
  expect(post.mock.calls[0][2]).toMatchObject({ timeout: 0, headers: { 'X-File-Name': 'Zertifikat%20%C3%BC.pdf' } });
});

test('files that would be refused are not sent', () => {
  expect(problemWith(pdf('A.PDF'))).toBe('');
  expect(problemWith(pdf('a.exe'))).toMatch(/cannot be uploaded/);
  expect(problemWith({ name: 'a.pdf', size: 0 })).toMatch(/empty/);
  expect(problemWith({ name: 'a.pdf', size: 11 * 1024 * 1024 })).toMatch(/larger than 10 MB/);
  render(<Form />);
  choose(pdf('tool.exe'));
  expect(screen.getByRole('alert')).toHaveTextContent('tool.exe');
  expect(post).not.toHaveBeenCalled();
});

test('several files at once are all kept, and the form is held until the last one', async () => {
  const finish = {};
  post.mockImplementation((_url, file) => new Promise((resolve) => { finish[file.name] = () => resolve({ data: { id: file.name, name: file.name } }); }));
  const onBusy = jest.fn();
  render(<Form onBusy={onBusy} />);
  choose(pdf('a.pdf'), pdf('b.pdf'));
  expect(onBusy).toHaveBeenLastCalledWith(true);
  await act(async () => { finish['a.pdf'](); });
  expect(onBusy).toHaveBeenLastCalledWith(true);
  await act(async () => { finish['b.pdf'](); });
  expect(onBusy).toHaveBeenLastCalledWith(false);
  expect(held().map((f) => f.id)).toEqual(['a.pdf', 'b.pdf']);
  fireEvent.click(screen.getByRole('button', { name: 'Remove a.pdf' }));
  expect(held().map((f) => f.id)).toEqual(['b.pdf']);
});

test('a refused or stopped upload is not kept', async () => {
  post.mockRejectedValueOnce(refusal('Only PDF files'));
  const onBusy = jest.fn();
  render(<Form onBusy={onBusy} />);
  choose(pdf());
  expect(await screen.findByRole('alert')).toHaveTextContent('report.pdf: Only PDF files');
  post.mockImplementationOnce((_u, _f, { signal }) => new Promise((_r, reject) => { signal.addEventListener('abort', () => reject(new Error('canceled'))); }));
  choose(pdf());
  fireEvent.click(await screen.findByRole('button', { name: 'Stop report.pdf' }));
  await waitFor(() => expect(onBusy).toHaveBeenLastCalledWith(false));
  expect(held()).toEqual([]);
  expect(screen.queryByRole('alert')).toBeNull();
});

test('the reason a file cannot be opened is readable', async () => {
  const body = new Blob(['{}']);
  jest.spyOn(apiV2, 'get').mockRejectedValue({ response: { status: 409, data: body } });
  const real = global.Response;
  global.Response = function Response() { return { json: async () => ({ message: 'This file is still being checked for viruses' }) }; };
  try {
    await expect(downloadFile('1', 'a.pdf')).rejects.toMatchObject({ response: { data: { message: 'This file is still being checked for viruses' } } });
  } finally { global.Response = real; }
});

test('a document from before uploading is shown by name, without a link', () => {
  render(<FileLinks files={[{ fileId: '1', name: 'new.pdf' }, { name: 'old.pdf' }]} />);
  expect(screen.getAllByRole('button')).toHaveLength(1);
  expect(screen.getByText('old.pdf (name only)')).toBeInTheDocument();
});
