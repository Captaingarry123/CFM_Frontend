/** The job window of TechDex PMS, for use outside the PMS page: with the styles of the PMS around it. */
import React from 'react';
import JobWindow from '../../techdexPms/live/JobWindow';
import '../../techdexPms/TechDexPms.css';

/** contents: the PMS shell covers the whole page, here only its window must show. */
export default function ShipPmsJobWindow({ id }) {
  return <div className="tdp-shell" style={{ display: 'contents' }}><JobWindow id={id} /></div>;
}
