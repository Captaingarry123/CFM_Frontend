/**
 * Forms library (client admin, DPA, QHSE manager): which forms this client uses.
 *
 * WHY: each client brings its own SMS forms at onboarding; the DexCentral
 * starter library covers the common ones so the hub works on day one. Here the
 * admin adds starter forms to the client's catalogue and sees every form in it
 * with its current version. Editing a form's fields (the form builder) comes next.
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { DataTable } from '../../ui';
import { v2ErrorMessage } from '../../services/v2/apiV2Client';
import { getStarterLibrary, installStarterForms, listFormTemplates } from '../../services/v2/formsApi';
import { Button, ScreenHeader } from '../client-admin/parts';

const BASIS = { format: 'Official format', required: 'Required by a convention', sms: 'Company SMS form' };
const where = (r) => (r.side === 'vessel' ? `Vessel · ${r.category}` : `${r.departmentCode} · ${r.category}`);

export default function FormsLibraryScreen() {
  const [starter, setStarter] = useState([]);
  const [catalogue, setCatalogue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    Promise.all([getStarterLibrary(), listFormTemplates({ status: 'all' })])
      .then(([s, c]) => {
        setStarter(s.items || []);
        setCatalogue(c.items || []);
      })
      .catch((e) => toast.error(v2ErrorMessage(e, 'Could not load the forms library')))
      .finally(() => setLoading(false));
  }, []);
  useEffect(load, [load]);

  const install = async (keys) => {
    setBusy(true);
    try {
      const data = await installStarterForms(keys);
      const done = [['Added', data.installed], ['Updated', data.updated || []]].filter(([, list]) => list.length).map(([what, list]) => `${what} ${list.length} form(s)`);
      toast.success(done.join('. ') || 'Already added');
      load();
    } catch (e) {
      toast.error(v2ErrorMessage(e, 'Could not add the forms'));
    } finally {
      setBusy(false);
    }
  };

  const notInstalled = starter.filter((s) => !s.installed);
  const improved = starter.filter((s) => s.update);

  return (
    <section className="!space-y-4 !p-4 text-dx-text">
      <ScreenHeader title="Forms library" subtitle="The forms this company uses. Starter forms can be added, then edited like your own SMS forms." />

      <div className="!space-y-2">
        <div className="flex items-end justify-between">
          <h3 className="!text-sm font-semibold">This company's forms ({catalogue.length})</h3>
        </div>
        <DataTable
          loading={loading}
          rows={catalogue}
          emptyMessage="No forms yet. Add starter forms below, or import your SMS forms."
          columns={[
            { key: 'code', label: 'Code', width: '60px' },
            { key: 'title', label: 'Form' },
            { key: 'where', label: 'Department', render: where, exportValue: where },
            { key: 'basis', label: 'Basis', render: (r) => r.legalReference || BASIS[r.basis], exportValue: (r) => r.legalReference || BASIS[r.basis] },
            { key: 'version', label: 'Version', width: '70px', render: (r) => r.version.number, exportValue: (r) => r.version.number },
            { key: 'status', label: 'Status', width: '80px', render: (r) => (r.status === 'active' ? 'In use' : 'Retired') },
          ]}
          report={{ title: 'Forms library' }}
        />
      </div>

      <div className="!space-y-2">
        <div className="flex items-end justify-between">
          <h3 className="!text-sm font-semibold">DexCentral starter forms ({notInstalled.length} not added{improved.length ? `, ${improved.length} with an update` : ''})</h3>
          <Button onClick={() => install(null)} disabled={busy || !(notInstalled.length + improved.length)}>{improved.length ? 'Add and update all' : 'Add all'}</Button>
        </div>
        {improved.length ? (
          <p className="!text-xs !text-dx-muted">An update makes a new version of the form. Records already filled in keep theirs, and a form your company changed is never updated.</p>
        ) : null}
        <DataTable
          loading={loading}
          rows={starter}
          rowKey={(r) => r.key}
          columns={[
            { key: 'code', label: 'Code', width: '60px' },
            { key: 'title', label: 'Form' },
            { key: 'where', label: 'Department', render: where, exportValue: where },
            { key: 'basis', label: 'Basis', render: (r) => r.legalReference || BASIS[r.basis], exportValue: (r) => r.legalReference || BASIS[r.basis] },
            {
              key: 'installed', label: '', width: '90px',
              render: (r) => (r.installed && !r.update ? 'Added' : <Button kind="secondary" disabled={busy} onClick={() => install([r.key])}>{r.update ? 'Update' : 'Add'}</Button>),
              exportValue: (r) => (r.update ? 'Update ready' : r.installed ? 'Added' : ''),
            },
          ]}
        />
      </div>
    </section>
  );
}
