/**
 * Opens the right window for an item: openItem('vendor', { id }) shows VendorItem.
 * To add a kind of item, write its window and add one line here.
 */
import React from 'react';
import {
  DataSourceItem,
  IndicatorItem,
  LogItem,
  LossEventItem,
  MoneyItem,
  PublishedReportItem,
  RegulationItem,
  RiskItem,
  TeamMemberItem,
} from './riskItems';
import { QhseRecordItem, QhseTypeItem, RowItem, VendorItem } from './departmentItems';

const WINDOWS = {
  indicator: IndicatorItem,
  risk: RiskItem,
  'loss-event': LossEventItem,
  money: MoneyItem,
  regulation: RegulationItem,
  'data-source': DataSourceItem,
  log: LogItem,
  'published-report': PublishedReportItem,
  'team-member': TeamMemberItem,
  vendor: VendorItem,
  'qhse-record': QhseRecordItem,
  'qhse-type': QhseTypeItem,
  row: RowItem,
};

export default function ItemDialog({ type, details, onClose }) {
  const Window = WINDOWS[type];
  return <Window {...details} onClose={onClose} />;
}
