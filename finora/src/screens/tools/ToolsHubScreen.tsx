import React from 'react';
import { Calculator, Coins, Landmark, Percent, PiggyBank, Search, Users } from 'lucide-react-native';
import Hub from '../../components/Hub';

export default function ToolsHubScreen() {
  return (
    <Hub
      title="Tools"
      intro="Small helpers for everyday money questions."
      groups={[
        { title: 'Calculators', items: [
          { icon: Coins, label: 'Currency Converter', route: 'CurrencyConverter' },
          { icon: PiggyBank, label: 'Savings Calculator', route: 'SavingsCalculator' },
          { icon: Landmark, label: 'Loan Calculator', route: 'LoanCalculator' },
          { icon: Percent, label: 'Compound Interest', route: 'CompoundInterest' },
          { icon: Calculator, label: 'Budget Planner 50/30/20', route: 'BudgetPlanner' },
          { icon: Users, label: 'Split the Bill', route: 'SplitBill' },
        ] },
        { title: 'Find', items: [{ icon: Search, label: 'Advanced Search', route: 'AdvancedSearch' }] },
      ]}
    />
  );
}
