import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { initCrashReporting } from './observability/sentry';

// Start crash reporting before the first render so startup errors are caught too.
initCrashReporting();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <App />
);
