/**
 * Development preview of the three portals with sample data:
 *   /dev/risk/risk-compliance-manager, /dev/risk/risk-analyst, /dev/risk/compliance-officer
 *
 * WHY: shows every screen filled, including those the new backend has no data for
 * yet, without a server or a login. The portals share one set of sample data, so
 * a step finished in one of them arrives in the next. Switch with the links at the
 * bottom; a page reload starts again. App.js mounts this in development only.
 */
import React from 'react';
import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { createSampleApi } from '../../services/risk/sampleApi';
import { roleLabel } from '../../components/risk/roles';
import { createRiskPortal } from './createRiskPortal';
import riskManager from './risk-manager/definition';
import riskAnalyst from './risk-analyst/definition';
import complianceOfficer from './compliance-officer/definition';

const apiFor = createSampleApi();
const previews = [riskManager, riskAnalyst, complianceOfficer].map((definition) => ({
  slug: definition.portalId,
  label: roleLabel(definition.role),
  Portal: createRiskPortal({
    ...definition,
    basePath: `/dev/risk/${definition.portalId}`,
    api: apiFor(definition.role),
    isSample: true,
  }),
}));

export default function RiskPreview() {
  return (
    <>
      <nav aria-label="Preview as" className="fixed bottom-2 right-2 z-[900] flex gap-2 rounded border border-dx-border bg-dx-surface p-2 text-xs text-dx-text">
        Preview as:
        {previews.map(({ slug, label }) => (
          <NavLink key={slug} to={`/dev/risk/${slug}`} className="text-dx-brand underline">{label}</NavLink>
        ))}
      </nav>
      <Routes>
        {previews.map(({ slug, Portal }) => (
          <Route key={slug} path={`${slug}/*`} element={<Portal />} />
        ))}
        <Route path="*" element={<Navigate to={`/dev/risk/${previews[0].slug}`} replace />} />
      </Routes>
    </>
  );
}
