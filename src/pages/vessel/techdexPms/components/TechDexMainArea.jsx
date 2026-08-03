import React from 'react';
import { useTechDexPms } from '../context/TechDexPmsContext';
import JobsView from './views/JobsView';
import DashboardView from './views/DashboardView';
import DryDockView from './views/DryDockView';
import StoresView from './views/StoresView';
import KpiView from './views/KpiView';
import DefectsView from './views/DefectsView';
import HistoryView from './views/HistoryView';
import CertsView from './views/CertsView';
import PurchasingView from './views/PurchasingView';
import VesselView from './views/VesselView';
import MedicalView from './views/MedicalView';

const VIEW_MAP = {
  'v-jobs': JobsView,
  'v-dash': DashboardView,
  'v-dd': DryDockView,
  'v-stores': StoresView,
  'v-kpi': KpiView,
  'v-defects': DefectsView,
  'v-hist': HistoryView,
  'v-certs': CertsView,
  'v-purch': PurchasingView,
  'v-vessel': VesselView,
  'v-medical': MedicalView
};

export default function TechDexMainArea() {
  const { filters } = useTechDexPms();
  const ActiveView = VIEW_MAP[filters.view] || JobsView;

  return (
    <main className="main">
      <div className={`view${filters.view === 'v-jobs' ? ' on' : ''}`} id="v-jobs">
        {filters.view === 'v-jobs' ? <JobsView /> : null}
      </div>
      {Object.entries(VIEW_MAP)
        .filter(([id]) => id !== 'v-jobs')
        .map(([id, Component]) => (
          <div key={id} className={`view scroll${filters.view === id ? ' on' : ''}`} id={id}>
            {filters.view === id ? <Component /> : null}
          </div>
        ))}
    </main>
  );
}
