/**
 * Example screen showing how to style with design tokens.
 * Every screen receives `goTo(screenId)` from PortalShell for in-portal links.
 * Data must come from src/services (later src/api), never from api.get here.
 */
import React from 'react';

const TemplateDashboard = ({ goTo }) => (
  <section className="p-6">
    <div className="rounded-[var(--dx-radius)] border border-dx-border bg-dx-surface p-6 text-dx-text shadow-[var(--dx-shadow-card)]">
      <h2 className="mb-2 text-lg font-semibold">Template portal</h2>
      <p className="mb-4 text-dx-muted">
        Replace this screen with real ones. Colours come from tokens (bg-dx-surface, text-dx-muted).
      </p>
      <button
        type="button"
        onClick={() => goTo('crew-database')}
        className="rounded-[var(--dx-radius-sm)] bg-dx-brand px-4 py-2 text-white hover:bg-dx-brand-dark"
      >
        Open crew database
      </button>
    </div>
  </section>
);

export default TemplateDashboard;
