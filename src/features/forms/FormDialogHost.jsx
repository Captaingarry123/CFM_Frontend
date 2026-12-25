/** Shows the form a button asked for with openForm(name). Mounted once, in App.js. */
import React, { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { onOpenForm } from './formDialogs';

const FormDialog = lazy(() => import('./FormDialog'));

export default function FormDialogHost() {
  const [name, setName] = useState(null);
  useEffect(() => onOpenForm(setName), []);
  const close = useCallback(() => setName(null), []);
  if (!name) return null;
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/40 !p-4">
      <Suspense fallback={null}>
        <FormDialog key={name} name={name} onClose={close} />
      </Suspense>
    </div>
  );
}
