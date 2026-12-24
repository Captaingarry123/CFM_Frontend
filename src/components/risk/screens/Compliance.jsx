/** Compliance registers: vendor screening, bank letters, declarations, data protection, regulation, supplier portal. */
import React from 'react';
import { Button, Card, Figures, RecordTable, Screen } from '../parts';
import { dueColumn } from '../columns';
import { badgeColumn, buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { regulationStatus } from '../items/riskItems';
import { beforeBracket, formatDate, formatLimit, formatMoney, isBreach, isOpen, isPast } from '../rules';
import { roleLabel } from '../roles';
import { useWorkspace } from '../workspaceContext';

export function VendorScreeningScreen() {
  const { model, openForm, openItem } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const screenings = model.ofWorkflow('WF-SCR');
  const screen = (vendor) =>
    openForm('vendor-screening', { preset: vendor && { vendorId: vendor.id, trigger: 'Annual re-screening' } });

  return (
    <Screen
      title="Vendor Screening"
      subtitle="Sanctions, PEP, adverse-media and ownership checks. Every vendor at least once a year."
      actions={<Button primary icon="fa-user-shield" onClick={() => screen()}>Screen a vendor</Button>}
    >
      <Figures
        items={[
          { label: 'Due in 30 days / overdue', value: model.figure('vendors', model.vendorsDue.length), detail: 'Vendors', tone: 'warning' },
          { label: 'Matches under review', value: screenings.filter((record) => isOpen(record) && record.step === 1).length, tone: 'danger' },
          { label: 'Suspended / blacklisted', value: model.figure('vendors', model.vendors.filter((vendor) => /Suspend|Blacklist/.test(vendor.status)).length) },
        ]}
      />
      <Card title="Due for screening">
        <RecordTable
          title="Vendors due for screening"
          rows={model.vendorsDue}
          emptyMessage={model.has('vendors') ? 'Nothing due' : 'Not connected yet: the vendor list comes from Purchasing'}
          columns={[
            { key: 'name', label: 'Vendor' },
            { key: 'status', label: 'Status' },
            textColumn('last', 'Last screened', (vendor) => formatDate(vendor.screening?.date)),
            textColumn('result', 'Result', (vendor) => vendor.screening?.result),
            dueColumn('next', 'Next due', (vendor) => vendor.screening?.nextDue),
            buttonsColumn((vendor) => (
              <>
                <Button small icon="fa-eye" onClick={() => openItem('vendor', { id: vendor.id })}>View</Button>
                <Button small primary onClick={() => screen(vendor)}>Screen</Button>
              </>
            )),
          ]}
        />
      </Card>
      <Card title="Screenings">
        <RecordTable
          title="Vendor screenings"
          rows={screenings}
          searchable
          columns={[
            reference,
            textColumn('vendor', 'Vendor', (record) => record.data.vendorName),
            textColumn('result', 'Result', (record) => record.data.result),
            textColumn('decision', 'Decision', (record) => record.data.decision),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
    </Screen>
  );
}

export function BankChangesScreen() {
  const { model } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  return (
    <Screen
      title="Bank-Detail Changes"
      subtitle="Vendors' new bank details are verified by Compliance (call-back to a known contact) — not by the person who manages the vendor."
    >
      <Card title="Bank changes">
        <RecordTable
          title="Bank-detail changes"
          rows={model.bankChanges}
          columns={[
            reference,
            textColumn('vendor', 'Vendor', (record) => record.data.vendorName),
            textColumn('uploadedBy', 'Uploaded by', (record) => record.raisedBy?.name),
            textColumn('document', model.isLive ? 'New account' : 'Document', (record) => record.data.documentNumber),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
    </Screen>
  );
}

/** `subtitle` replaces the text for departments that only see their own declarations. */
export function GiftsInterestsScreen({ subtitle }) {
  const { model, openForm } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const { gifts } = model.approvalRules;
  return (
    <Screen
      title="Gifts, Hospitality & Conflicts of Interest"
      subtitle={subtitle || `Every declaration made by staff. ${
        gifts.limit === null ? 'Your company has set no limit, so each one' : `Above ${formatLimit(gifts)}, or any conflict,`
      } needs the ${roleLabel(gifts.approver)}.`}
      actions={<Button primary icon="fa-gift" onClick={() => openForm('gift-declaration')}>Declare</Button>}
    >
      <Card title="Declarations">
        <RecordTable
          title="Gifts, hospitality and conflicts of interest"
          rows={model.ofWorkflow('WF-GFT')}
          searchable
          columns={[
            reference,
            textColumn('declaredBy', 'Declared by', (record) => record.raisedBy?.name),
            textColumn('type', 'Type', (record) => beforeBracket(record.data.declarationType)),
            textColumn('party', 'Party', (record) => record.data.party),
            textColumn('value', 'Value', (record) => formatMoney(record.data.value, record.data.currency), { align: 'right' }),
            textColumn('assessment', 'Assessment', (record) => record.data.assessment),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
    </Screen>
  );
}

export function DataProtectionScreen() {
  const { model, openForm } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const cases = model.ofWorkflow('WF-DPR');
  const open = cases.filter(isOpen);
  return (
    <Screen
      title="Data Protection"
      subtitle="Personal data requests (30 days) and breaches (72 hours)."
      actions={
        <Button primary icon="fa-user-lock" onClick={() => openForm('data-protection-case')}>Record case</Button>
      }
    >
      <Figures
        items={[
          { label: 'Open', value: open.length },
          { label: 'Breaches open', value: open.filter((record) => isBreach(record.data.caseType)).length, tone: 'danger' },
          { label: 'Overdue', value: open.filter((record) => isPast(record.data.dueDate)).length, tone: 'danger' },
        ]}
      />
      <Card title="Cases">
        <RecordTable
          title="Data protection cases"
          rows={cases}
          columns={[
            reference,
            textColumn('type', 'Type', (record) => beforeBracket(record.data.caseType)),
            textColumn('subject', 'Person / group', (record) => record.data.subject),
            dueColumn('due', 'Due', (record) => record.data.dueDate, (record) => !isOpen(record)),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
    </Screen>
  );
}

export function RegulatoryChangesScreen() {
  const { model, openForm, openItem } = useWorkspace();
  return (
    <Screen
      title="Regulatory Changes"
      subtitle="New or changed rules, who must act, and progress."
      actions={
        <>
          <Button icon="fa-pen" onClick={() => openForm('regulatory-update')}>Update</Button>
          <Button primary icon="fa-scale-balanced" onClick={() => openForm('regulatory-change')}>Log change</Button>
        </>
      }
    >
      <Card title="Register">
        <RecordTable
          title="Regulatory changes"
          rows={model.regulatoryChanges}
          searchable
          columns={[
            { key: 'id', label: 'Ref' },
            { key: 'title', label: 'Rule' },
            { key: 'source', label: 'Source' },
            dueColumn('effective', 'Effective', (change) => change.effectiveFrom, (change) => !isOpen(change)),
            textColumn('departments', 'Departments', (change) => change.departments.join(', ')),
            textColumn('leadOwner', 'Lead owner', (change) => change.leadOwner.split(' — ')[0]),
            badgeColumn('status', 'Status', regulationStatus),
            textColumn('latest', 'Latest', (change) => change.updates[0]?.text || change.requirement),
            buttonsColumn((change) => (
              <>
                <Button small icon="fa-eye" onClick={() => openItem('regulation', { id: change.id })}>View</Button>
                {isOpen(change) ? (
                  <Button
                    small
                    icon="fa-pen"
                    onClick={() => openForm('regulatory-update', { preset: { changeId: change.id, status: change.status } })}
                  >
                    Update
                  </Button>
                ) : null}
              </>
            )),
          ]}
        />
      </Card>
    </Screen>
  );
}

export function SupplierPortalScreen() {
  const { model, openItem } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const onPortal = new Set(model.supplierPortalUsers.map((user) => user.vendorId));
  const viewVendor = (idOf) =>
    buttonsColumn((row) => <Button small icon="fa-eye" onClick={() => openItem('vendor', { id: idOf(row) })}>View</Button>);
  return (
    <Screen title="Supplier Portal" subtitle="Vendors with portal access and the documents they upload for verification.">
      <Card title="Documents to verify / verified">
        <RecordTable
          title="Supplier documents"
          rows={model.ofWorkflow('WF-SDU')}
          columns={[
            reference,
            textColumn('vendor', 'Vendor', (record) => record.data.vendorName),
            textColumn('document', 'Document', (record) => record.data.documentType),
            textColumn('validUntil', 'Valid until', (record) => formatDate(record.data.validUntil)),
            step,
            status,
            buttons,
          ]}
        />
      </Card>
      <Card title="Portal users">
        <RecordTable
          title="Supplier portal users"
          rows={model.supplierPortalUsers}
          rowKey={(user) => user.vendorId}
          searchable
          columns={[
            { key: 'vendor', label: 'Vendor' },
            { key: 'contact', label: 'Contact' },
            { key: 'openRfqs', label: 'Open RFQs', align: 'right' },
            { key: 'openOrders', label: 'Open POs', align: 'right' },
            { key: 'negotiations', label: 'Negotiations', align: 'right' },
            viewVendor((user) => user.vendorId),
          ]}
        />
      </Card>
      <Card title="Vendors not on the portal (Purchase Assistant enters their quotes)">
        <RecordTable
          title="Vendors not on the portal"
          rows={model.vendors.filter((vendor) => !onPortal.has(vendor.id))}
          columns={[
            { key: 'name', label: 'Vendor' },
            { key: 'country', label: 'Country' },
            { key: 'status', label: 'Status' },
            viewVendor((vendor) => vendor.id),
          ]}
        />
      </Card>
    </Screen>
  );
}
