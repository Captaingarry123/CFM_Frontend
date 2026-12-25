/** The documents of a record: { fileId, name }, or only a name on records from before files could be uploaded. */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { downloadFile } from '../../services/v2/filesApi';

export default function FileLinks({ files }) {
  const [opening, setOpening] = useState(null);
  const open = async ({ fileId, name }) => {
    setOpening(fileId);
    try {
      await downloadFile(fileId, name);
    } catch (error) {
      toast.error(v2ErrorMessage(error, 'Could not open the file'));
    }
    setOpening(null);
  };
  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {files.map((file, index) =>
        file.fileId ? (
          <button
            key={file.fileId}
            type="button"
            disabled={opening === file.fileId}
            className="break-all text-left !text-dx-brand hover:underline disabled:opacity-60"
            onClick={() => open(file)}
          >
            <i className="fa-solid fa-paperclip" aria-hidden="true" /> {file.name}
          </button>
        ) : (
          <span key={`${file.name}:${index}`} className="break-all !text-dx-muted">{file.name} (name only)</span>
        )
      )}
    </span>
  );
}
