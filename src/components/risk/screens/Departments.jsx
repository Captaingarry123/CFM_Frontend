/**
 * Read-only views of other departments. Risk & Compliance sees the same lists as
 * the owners do, but every change is made in the owner's portal.
 *
 * These lists can be long, so each is loaded when its screen is opened.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { Select } from '../../../ui';
import { Badge, Button, ButtonRow, Card, Emphasis, FieldList, Figures, Meter, Note, Paragraph, RecordTable, Screen, Stack } from '../parts';
import { dueColumn } from '../columns';
import { badgeColumn, buttonsColumn, textColumn, useRecordColumns } from '../recordColumns';
import { COMPLIANCE_OFFICER, RISK_MANAGER } from '../roles';
import {
  formatDate,
  formatMoney,
  isOpen,
  isOrderLate,
  lastMilestone,
  orderPlace,
  vendorTone,
} from '../rules';
import { isQhseOpen, QHSE_TYPES, qhseStatus, riskOfQhseRecord } from '../qhse';
import { cellText } from '../../../ui/report/reportExport';
import { VendorButtons } from '../vendorButtons';
import { useWorkspace } from '../workspaceContext';

const sumOf = (rows, read) => rows.reduce((total, row) => total + (Number(read(row)) || 0), 0);
const moneyColumn = (key, label) => textColumn(key, label, (row) => formatMoney(row[key]), { align: 'right' });

/** { data, error, retry }; `data` is undefined while loading and null when the department is not connected. */
export function useDepartment(name) {
  const { loadDepartment } = useWorkspace();
  const [state, setState] = useState({ data: undefined, error: false });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let left = false; // the user may move on before the answer arrives
    setState({ data: undefined, error: false });
    loadDepartment(name)
      .then((data) => !left && setState({ data, error: false }))
      .catch(() => !left && setState({ data: undefined, error: true }));
    return () => {
      left = true;
    };
  }, [loadDepartment, name, attempt]);
  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  return { ...state, retry };
}

/** Shows loading and failure the same way on every department screen. */
export function DepartmentScreen({ department, children, ...screen }) {
  const { data, error, retry } = useDepartment(department);
  if (error) {
    return (
      <Screen {...screen}>
        <Card>
          <Paragraph>Could not load this list.</Paragraph>
          <Button onClick={retry}>Try again</Button>
        </Card>
      </Screen>
    );
  }
  if (data === undefined) {
    return (
      <Screen {...screen}>
        <Note>Loading…</Note>
      </Screen>
    );
  }
  return children(data, screen);
}

/** "View" for a row that has no window of its own: shows its cells, linked records and notes. */
function useRowButton(screen, columns, { idOf, titleOf = idOf, recordIdsOf }) {
  const { openItem } = useWorkspace();
  return buttonsColumn((row) => (
    <Button
      small
      icon="fa-eye"
      onClick={() =>
        openItem('row', {
          id: idOf(row),
          title: titleOf(row),
          screen,
          fields: columns.map((column) => [column.label, cellText(column, row)]),
          recordIds: recordIdsOf?.(row),
        })
      }
    >
      View
    </Button>
  ));
}

function RowTable({ title, screen, columns, rows, idOf, titleOf, recordIdsOf, ...table }) {
  const button = useRowButton(screen, columns, { idOf, titleOf, recordIdsOf });
  return <RecordTable title={title} columns={[...columns, button]} rows={rows} rowKey={idOf} {...table} />;
}

/* ---------- QHSE ---------- */

export function QhseScreen() {
  const { model, openForm, openItem } = useWorkspace();
  return (
    <DepartmentScreen
      department="qhse"
      title="Safety & Compliance (QHSE)"
      subtitle="Live from the QHSE portals (DPA, Safety Manager, QHSE Manager and others). Records are owned and actioned there."
    >
      {(records, screen) => {
        if (!records) {
          return (
            <Screen {...screen}>
              <Card title="Not connected">
                <Paragraph>The QHSE data appears here once the QHSE portals (Safety Manager, DPA, QHSE Manager…) share their records.</Paragraph>
              </Card>
            </Screen>
          );
        }
        const known = records.filter((record) => QHSE_TYPES[record.workflow]);
        const types = Object.keys(QHSE_TYPES)
          .map((id) => ({ id, records: known.filter((record) => record.workflow === id) }))
          .filter((type) => type.records.length > 0);
        const openCount = (type) => type.records.filter(isQhseOpen).length;
        const isManager = model.me.role === RISK_MANAGER;
        return (
          <Screen {...screen}>
            <Card title="By type">
              <RecordTable
                title="QHSE records by type"
                rows={types}
                columns={[
                  textColumn('type', 'Type', (type) => QHSE_TYPES[type.id].label),
                  textColumn('total', 'Total', (type) => type.records.length, { align: 'right' }),
                  textColumn('open', 'Open', openCount, { align: 'right' }),
                  buttonsColumn((type) => (
                    <Button small icon="fa-eye" onClick={() => openItem('qhse-type', type)}>View</Button>
                  )),
                ]}
              />
            </Card>
            <Card title="Open safety & compliance records">
              <RecordTable
                title="Open QHSE records"
                rows={known.filter(isQhseOpen)}
                searchable
                columns={[
                  { key: 'id', label: 'Ref' },
                  textColumn('type', 'Type', (record) => QHSE_TYPES[record.workflow].label),
                  textColumn('vessel', 'Vessel', (record) => record.vessel || '—'),
                  { key: 'title', label: 'Title' },
                  badgeColumn('status', 'Status', qhseStatus),
                  buttonsColumn((record) => (
                    <>
                      <Button small icon="fa-eye" onClick={() => openItem('qhse-record', { id: record.id, record })}>View</Button>
                      {isManager ? (
                        <Button
                          small
                          primary
                          icon="fa-shield-halved"
                          onClick={() =>
                            openForm('treatment-action', {
                              preset: { riskId: riskOfQhseRecord(record), action: `Follow up ${record.id} — ${record.title}` },
                            })
                          }
                        >
                          Action
                        </Button>
                      ) : (
                        <Button
                          small
                          icon="fa-lightbulb"
                          onClick={() =>
                            openForm('recommendation', {
                              preset: { about: `${record.id} ${record.title}`, riskId: riskOfQhseRecord(record) },
                            })
                          }
                        >
                          Recommend
                        </Button>
                      )}
                    </>
                  )),
                ]}
              />
            </Card>
          </Screen>
        );
      }}
    </DepartmentScreen>
  );
}

/* ---------- purchase order tracking ---------- */

const ORDER_FILTERS = [
  { value: 'open', label: 'Open POs', keep: isOpen },
  { value: 'late', label: 'Late vs required date', keep: isOrderLate },
  { value: 'all', label: 'All POs', keep: () => true },
];

export function PoTrackingScreen() {
  const [filter, setFilter] = useState(ORDER_FILTERS[0].value);
  const { focus, focusOn } = useWorkspace();
  return (
    <DepartmentScreen
      department="purchaseOrders"
      title="PO Tracking"
      subtitle="Every PO from issue to payment: where the goods are now, line by line (ordered → confirmed → dispatched → received → accepted → delivered). Shared by Procurement and the Warehouse."
      actions={<Select value={filter} onChange={setFilter} options={ORDER_FILTERS} />}
    >
      {(orders, screen) => {
        const open = orders.filter(isOpen);
        const at = (place) => open.filter((order) => orderPlace(order) === place).length;
        const tracked = orders.find((order) => order.number === focus.order);
        const { keep, label } = ORDER_FILTERS.find((option) => option.value === filter);
        return (
          <Screen {...screen}>
            <Figures
              items={[
                { label: 'Open POs', value: open.length, detail: formatMoney(sumOf(open, (order) => order.value)) },
                { label: 'With vendor', value: at('vendor'), detail: 'Not yet dispatched' },
                { label: 'In transit to hub', value: at('transit') },
                { label: 'At hub', value: at('hub'), detail: 'Incl. quarantine' },
                { label: 'Late', value: orders.filter(isOrderLate).length, detail: 'Past required date', tone: 'danger' },
              ]}
            />
            {tracked ? <TrackedOrder order={tracked} onClose={() => focusOn('order', null)} /> : null}
            <Card title="Purchase orders">
              <OrderTable orders={orders.filter(keep)} title={`Purchase orders — ${label}`} onTrack={(number) => focusOn('order', number)} />
            </Card>
          </Screen>
        );
      }}
    </DepartmentScreen>
  );
}

const milestoneText = (order) => order.milestones[lastMilestone(order)]?.name || 'To issue';

function OrderTable({ title, orders, onTrack }) {
  const { openRecord } = useWorkspace();
  return (
    <RecordTable
      title={title}
      rows={orders}
      rowKey={(order) => order.number}
      searchable
      emptyMessage="No POs"
      columns={[
        { key: 'number', label: 'PO' },
        { key: 'recordId', label: 'Requisition' },
        { key: 'vessel', label: 'Vessel' },
        { key: 'vendor', label: 'Vendor' },
        moneyColumn('value', 'Value'),
        textColumn('requiredBy', 'Required by', (order) => formatDate(order.requiredBy)),
        {
          key: 'progress',
          label: 'Progress',
          render: (order) => (
            <>
              <Meter share={(lastMilestone(order) + 1) / order.milestones.length} />
              <Note>{milestoneText(order)}</Note>
            </>
          ),
          exportValue: milestoneText,
        },
        { key: 'whereNow', label: 'Where now' },
        buttonsColumn((order) => (
          <>
            <Button small primary icon="fa-location-dot" onClick={() => onTrack(order.number)}>Track</Button>
            <Button small icon="fa-eye" onClick={() => openRecord(order.recordId)}>View</Button>
          </>
        )),
      ]}
    />
  );
}

const ORDER_LINE_COLUMNS = [
  { key: 'code', label: 'Code' },
  { key: 'description', label: 'Description' },
  { key: 'unit', label: 'Unit' },
  ...['Ordered', 'Confirmed', 'Dispatched', 'Received', 'Accepted'].map((label) => ({ key: label.toLowerCase(), label, align: 'right' })),
  {
    key: 'rejected',
    label: 'Rejected',
    align: 'right',
    render: (line) => (line.rejected > 0 ? <Emphasis tone="danger">{line.rejected}</Emphasis> : line.rejected),
    exportValue: (line) => line.rejected,
  },
  { key: 'delivered', label: 'Delivered', align: 'right' },
  { key: 'bin', label: 'Bin' },
  { key: 'location', label: 'Now at' },
];

function TrackedOrder({ order, onClose }) {
  const { openRecord } = useWorkspace();
  return (
    <Card title={`Tracking ${order.number} — ${order.vessel}`}>
      <Stack>
        <FieldList
          fields={[
            ['Requisition', order.recordId],
            ['Vendor', order.vendor],
            ['Value', formatMoney(order.value)],
            ['Buyer', order.buyer],
            ['Deliver to', `${order.deliverTo} · hub ${order.hub}`],
            ['Required on board', formatDate(order.requiredBy)],
            ['Where now', order.whereNow],
          ]}
        />
        <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {order.milestones.map((milestone, index) => (
            <li key={milestone.name} className="rounded-[var(--dx-radius-sm)] border border-dx-border !p-2 !text-xs">
              <strong className="block">{index + 1}. {milestone.name}</strong>
              <Badge tone={milestone.done ? 'success' : undefined}>
                {milestone.done ? (milestone.date ? formatDate(milestone.date) : 'Done') : 'Pending'}
              </Badge>
              {milestone.done && milestone.by ? <Note>{milestone.by}</Note> : null}
              {milestone.detail ? <Note>{milestone.detail}</Note> : null}
            </li>
          ))}
        </ol>
        <RecordTable title={`PO lines ${order.number}`} rows={order.lines} rowKey={(line) => line.code} columns={ORDER_LINE_COLUMNS} />
        <ButtonRow>
          <Button icon="fa-eye" onClick={() => openRecord(order.recordId)}>View requisition</Button>
          <Button icon="fa-xmark" onClick={onClose}>Close</Button>
        </ButtonRow>
      </Stack>
    </Card>
  );
}

/* ---------- vessel budgets ---------- */

/** Share of the budget line that is spent or promised. */
const usedShare = (line) => (line.allocated ? (line.actual + line.committed) / line.allocated : 0);

const BUDGET_COLUMNS = [
  textColumn('vessel', 'Vessel', (line) => `${line.vessel} · ${line.fleetGroup}`),
  textColumn('line', 'OPEX code', (line) => `${line.code} ${line.name}`),
  moneyColumn('allocated', 'Allocated'),
  moneyColumn('actual', 'Actual'),
  moneyColumn('committed', 'Committed'),
  moneyColumn('inApproval', 'In approval'),
  {
    key: 'available',
    label: 'Available',
    align: 'right',
    render: (line) => {
      const nearlyUsed = usedShare(line) > 0.9 ? 'warning' : 'success';
      return <Emphasis tone={line.available < 0 ? 'danger' : nearlyUsed}>{formatMoney(line.available)}</Emphasis>;
    },
    exportValue: (line) => formatMoney(line.available),
  },
  {
    key: 'used',
    label: 'Used',
    render: (line) => (
      <>
        <Meter share={usedShare(line)} tone={usedShare(line) > 0.9 ? 'danger' : undefined} /> {Math.round(usedShare(line) * 100)}%
      </>
    ),
    exportValue: (line) => `${Math.round(usedShare(line) * 100)}%`,
  },
];

const ALL_VESSELS = 'all';

export function VesselBudgetsScreen() {
  const { model } = useWorkspace();
  const [vessel, setVessel] = useState(ALL_VESSELS);
  // An approval step held by Technical means the PO is over its budget line; within budget it goes to Procurement.
  const overBudget = model.records.filter(
    (record) => record.workflow === 'WF-REQ' && isOpen(record) && record.step === 7 && ['TSUPT', 'TD'].includes(record.owner?.role)
  );
  return (
    <DepartmentScreen
      department="budgets"
      title={`Vessel Budgets — FY${new Date().getFullYear()}`}
      subtitle="Vessel OPEX budget per vessel × code. Set by Technical in the live Technical portals (OPEX Management). Procurement checks it at PO approval and commits it when the PO is issued; it becomes actual when the invoice is matched."
      actions={
        <Select
          value={vessel}
          onChange={setVessel}
          options={[{ value: ALL_VESSELS, label: 'All vessels in my fleet groups' }, ...model.vessels]}
        />
      }
    >
      {(lines, screen) => {
        const shown = vessel === ALL_VESSELS ? lines : lines.filter((line) => line.vessel === vessel);
        const total = (key) => sumOf(shown, (line) => line[key]);
        const available = total('available');
        return (
          <Screen {...screen}>
            <Figures
              items={[
                { label: 'Allocated', value: formatMoney(total('allocated')), detail: `${new Set(shown.map((line) => line.vessel)).size} vessel(s)` },
                { label: 'Actual (invoiced)', value: formatMoney(total('actual')), detail: 'Year to date' },
                { label: 'Committed (open POs)', value: formatMoney(total('committed')), detail: 'Not yet invoiced' },
                { label: 'Available', value: formatMoney(available), detail: 'Allocated − actual − committed', tone: available < 0 ? 'danger' : 'success' },
                { label: 'Over-budget POs', value: overBudget.length, detail: 'With Technical (Supt / Director portal)', tone: overBudget.length ? 'warning' : undefined },
              ]}
            />
            {overBudget.length ? <OverBudgetOrders records={overBudget} lines={lines} /> : null}
            <Card title="Budget lines">
              <RowTable
                key={vessel}
                title="Vessel budgets"
                screen="Vessel Budgets"
                rows={shown}
                columns={BUDGET_COLUMNS}
                idOf={(line) => `${line.vessel} ${line.code}`}
                searchable
              />
            </Card>
          </Screen>
        );
      }}
    </DepartmentScreen>
  );
}

function OverBudgetOrders({ records, lines }) {
  const { reference, buttons } = useRecordColumns();
  const fact = (record, label) => record.facts?.find((item) => item.label === label)?.value;
  const codeOf = (record) => fact(record, 'Budget line')?.split(' ')[0];
  const lineOf = (record) => lines.find((line) => line.vessel === record.vessel && line.code === codeOf(record));
  return (
    <Card title="POs over the budget line — waiting for Technical (budget owner, Technical portal)">
      <RecordTable
        title="POs over the budget line"
        rows={records}
        columns={[
          reference,
          textColumn('vessel', 'Vessel', (record) => record.vessel),
          textColumn('line', 'Line', codeOf),
          textColumn('value', 'PO value', (record) => fact(record, 'PO value'), { align: 'right' }),
          textColumn('available', 'Available', (record) => (lineOf(record) ? formatMoney(lineOf(record).available) : '—'), { align: 'right' }),
          buttons,
        ]}
      />
    </Card>
  );
}

/* ---------- hub stock ---------- */

const stockValue = (item) => item.quantity * item.unitValue;

const STOCK_COLUMNS = [
  { key: 'id', label: 'ID' },
  { key: 'hub', label: 'Hub' },
  { key: 'code', label: 'Code' },
  { key: 'description', label: 'Description' },
  { key: 'quantity', label: 'Qty', align: 'right' },
  { key: 'unit', label: 'Unit' },
  moneyColumn('unitValue', 'Unit value'),
  textColumn('value', 'Value', (item) => formatMoney(stockValue(item)), { align: 'right' }),
  badgeColumn('kind', 'Type', ({ kind }) => ({
    label: kind,
    tone: { Surplus: 'success', Strategic: 'brand', Quarantine: 'danger' }[kind],
  })),
  { key: 'bin', label: 'Bin' },
  badgeColumn('condition', 'Condition', ({ condition }) => ({ label: condition, tone: condition === 'Good' ? 'success' : 'danger' })),
  { key: 'origin', label: 'Origin' },
  textColumn('since', 'Since', (item) => formatDate(item.since)),
];

export function HubStockScreen() {
  return (
    <DepartmentScreen
      department="stock"
      title="Hub Stock"
      subtitle='All hubs — surplus, strategic and quarantine stock. Goods held for vessels are under "Held for vessels".'
    >
      {(items, screen) => {
        const inStock = items.filter((item) => item.quantity > 0);
        const needsDecision = inStock.filter((item) => item.kind === 'Quarantine' || item.condition !== 'Good');
        return (
          <Screen {...screen}>
            <Figures
              items={[
                { label: 'Lines', value: inStock.length },
                { label: 'Value', value: formatMoney(sumOf(items, stockValue)) },
                {
                  label: 'Surplus',
                  value: formatMoney(sumOf(items.filter((item) => item.kind === 'Surplus'), stockValue)),
                  detail: 'Can go to vessels',
                },
                { label: 'Quarantine / not good', value: needsDecision.length, detail: 'Decide', tone: 'danger' },
              ]}
            />
            <Card title="Stock">
              <RowTable
                title="Hub stock"
                screen="Hub Stock"
                rows={items}
                columns={STOCK_COLUMNS}
                idOf={(item) => item.id}
                titleOf={(item) => `${item.id} ${item.description}`}
                searchable
              />
            </Card>
          </Screen>
        );
      }}
    </DepartmentScreen>
  );
}

/* ---------- vendors ---------- */

/** Known for sample vendors only; Purchasing's live list does not keep these. */
const SAMPLE_ONLY = ['id', 'rating', 'framework', 'openOrders'];

export function VendorsScreen() {
  const { model, openForm, can } = useWorkspace();
  const { reference, step, status, buttons } = useRecordColumns();
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Vendor' },
    textColumn('categories', model.isLive ? 'Supplies' : 'Categories', (vendor) => vendor.categories.join(', ') || '—'),
    { key: 'country', label: 'Country' },
    textColumn('rating', 'Rating', (vendor) => (vendor.rating ? `${vendor.rating.toFixed(1)} / 5` : '—')),
    badgeColumn('status', 'Status', (vendor) => ({ label: vendor.status, tone: vendorTone(vendor.status) })),
    { key: 'framework', label: 'Framework' },
    { key: 'openOrders', label: 'Open POs', align: 'right' },
    ...(model.isLive ? [dueColumn('next', 'Next screening', (vendor) => vendor.screening.nextDue)] : []),
    buttonsColumn((vendor) => <VendorButtons vendor={vendor} />),
  ];
  return (
    <Screen
      title="Vendors"
      subtitle={
        model.isLive
          ? 'The supplier list of Purchasing. A suspended or blacklisted vendor cannot be used in a spending request.'
          : 'Approved vendor list. POs can only go to Approved vendors; "On watch" needs PM sign-off on each PO.'
      }
      actions={
        can('vendor-request') ? (
          <Button primary icon="fa-handshake" onClick={() => openForm('vendor-request')}>Request new vendor</Button>
        ) : null
      }
    >
      <Card title={model.isLive ? 'Vendor list' : 'Approved vendor list'}>
        <RecordTable
          title="Vendors"
          rows={model.vendors}
          searchable
          emptyMessage="No vendors yet"
          columns={model.isLive ? columns.filter((column) => !SAMPLE_ONLY.includes(column.key)) : columns}
        />
      </Card>
      {model.isLive ? null : (
        <Card title="Vendor requests">
          <RecordTable
            title="Vendor requests"
            rows={model.ofWorkflow('WF-VEN')}
            columns={[
              reference,
              textColumn('vendor', 'Vendor', (record) => record.data.vendorName),
              textColumn('categories', 'Categories', (record) => (record.data.categories || []).join(', ')),
              textColumn('requestedBy', 'Requested by', (record) => record.raisedBy?.name),
              step,
              status,
              buttons,
            ]}
          />
        </Card>
      )}
    </Screen>
  );
}

/* ---------- goods discrepancies ---------- */

export function GoodsDiscrepanciesScreen() {
  const { model } = useWorkspace();
  const { reference, step, status, timeLeft, buttons } = useRecordColumns();
  const list = model.ofWorkflow('WF-GDR');
  const columns = [
    reference,
    textColumn('requisition', 'Requisition', (record) => record.data.requisitionId),
    textColumn('vendor', 'Vendor', (record) => record.data.vendorName),
    textColumn('hub', 'Hub', (record) => record.data.hub),
    textColumn('inspection', 'QC result', (record) => record.data.inspectionResult),
    textColumn('decision', 'Decision', (record) => record.data.decision),
    step,
    status,
    timeLeft,
    buttons,
  ];
  return (
    <Screen
      title="Goods Discrepancies"
      subtitle="Short, damaged or wrong goods and missing certificates. The requisition is held until this is settled."
    >
      <Card title="Open">
        <RecordTable title="Open goods discrepancies" rows={list.filter(isOpen)} columns={columns} emptyMessage="None open" />
      </Card>
      <Card title="Closed">
        <RecordTable title="Closed goods discrepancies" rows={list.filter((record) => !isOpen(record))} columns={columns} />
      </Card>
    </Screen>
  );
}

/* ---------- released to finance ---------- */

const PAYABLE_COLUMNS = [
  { key: 'recordId', label: 'Ref' },
  { key: 'order', label: 'PO' },
  { key: 'vendor', label: 'Vendor' },
  moneyColumn('orderValue', 'PO value'),
  { key: 'invoice', label: 'Invoice' },
  textColumn(
    'payable',
    'Payable',
    // Cents matter here: this is the amount that leaves the bank.
    (row) => `$${row.payable.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    { align: 'right' }
  ),
  textColumn('due', 'Due', (row) => formatDate(row.due)),
  badgeColumn('status', 'Status', ({ status }) => ({ label: status, tone: status === 'Paid' ? 'success' : 'brand' })),
];

export function ReleasedToFinanceScreen() {
  return (
    <DepartmentScreen
      department="payables"
      title="Released to Finance"
      subtitle="Matched invoices waiting for payment on their due date."
    >
      {(rows, screen) => (
        <Screen {...screen}>
          <Card title="Payables">
            <RowTable
              title="Released to Finance"
              screen="Released to Finance"
              rows={rows}
              columns={PAYABLE_COLUMNS}
              idOf={(row) => row.recordId}
              titleOf={(row) => `${row.order} ${row.vendor}`}
              recordIdsOf={(row) => [row.recordId]}
              searchable
            />
          </Card>
        </Screen>
      )}
    </DepartmentScreen>
  );
}
