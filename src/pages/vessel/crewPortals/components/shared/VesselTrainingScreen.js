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
      subtitle="Training records and schedules for vessel crew."
    />
  );
}
