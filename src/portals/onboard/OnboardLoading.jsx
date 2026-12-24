/** Shown for the moment it takes to load the sample data of the demo login. */
import React from 'react';

export default function OnboardLoading({ failed }) {
  return <p className="p-6 text-sm text-dx-muted">{failed ? 'The sample data could not be loaded. Reload the page.' : 'Loading…'}</p>;
}
