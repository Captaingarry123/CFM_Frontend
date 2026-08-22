/**
 * STEP 22 — Vessel-side Training & Competency (Master / HOD write)
 */
import React from 'react';
import TrainingCompetencyScreen from '../../../../../components/training/TrainingCompetencyScreen';

export default function VesselTrainingScreen() {
  return (
    <TrainingCompetencyScreen
      embedded
      canWrite
      preset="full"
      title="Training and Competency"
      subtitle="GET/POST /api/training — Master / HOD write. Same Training collection as Officer, DPA, Crew Manager, and Superintendent."
    />
  );
}
