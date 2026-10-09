import React from 'react';
import GrievancesHubScreen from '../../../../../../components/grievances/GrievancesHubScreen';

export default function GrievanceScreen() {
  return (
    <GrievancesHubScreen
      preset="vessel"
      title="Crew Grievance Handling"
      subtitle="MLC 2006 — file, record and escalate. Same case ID visible to authorized shore roles."
    />
  );
}
