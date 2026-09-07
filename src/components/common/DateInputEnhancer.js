import { useEffect } from 'react';
import { mountDateInputEnhancer } from '../../utils/enhanceDateInputs';

/** Site-wide: modern date/time fields — click anywhere to open native picker. */
export default function DateInputEnhancer() {
  useEffect(() => mountDateInputEnhancer(document.body), []);
  return null;
}
