// Loaded automatically by `npm test` (Create React App) before every test file.
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// jsdom has no TextEncoder; jsPDF (used for A4 report export) needs it.
if (typeof global.TextEncoder === 'undefined') global.TextEncoder = TextEncoder;
if (typeof global.TextDecoder === 'undefined') global.TextDecoder = TextDecoder;
