import React, { Suspense, lazy } from 'react';

const VesselEquipmentPMS = lazy(() => import('./VesselEquipmentPMS'));

/**
 * Equipment tree only — no vessel sidebar or dashboard chrome (for opening in a new tab).
 */
export default function VesselEquipmentPMSStandalone() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#eef2f7]">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center p-8 text-center text-sm text-slate-600">
            Loading equipment tree…
          </div>
        }
      >
        <VesselEquipmentPMS />
      </Suspense>
    </div>
  );
}
