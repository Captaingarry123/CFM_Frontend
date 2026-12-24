/** Finance portals on the new backend. URL: /finance */
import React from 'react';
import DepartmentGate from '../shared/DepartmentGate';
import { createFinancePortal } from './createFinancePortal';
import definitions from './definitions';

export default function FinancePortal() {
  return <DepartmentGate title="Finance" basePath="/finance" definitions={definitions} createPortal={createFinancePortal} />;
}
