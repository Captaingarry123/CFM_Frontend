import React from 'react';
import BudgetCostExpensesScreen from '../../../../../../components/budget/BudgetCostExpensesScreen';

export default function MasterBudgetScreen() {
  return (
    <BudgetCostExpensesScreen
      embedded
      canWrite={false}
      title="Vessel Budget"
      subtitle="Vessel-scoped budget view when your role and vessel context permit."
    />
  );
}
