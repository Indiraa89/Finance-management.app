import React from 'react';
import { Activity, Calendar, Coins, CreditCard, Gauge, Layers, Lightbulb, Scale, TrendingDown, TrendingUp, Trophy, Wallet } from 'lucide-react-native';
import Hub from '../../components/Hub';

export default function ReportsHubScreen() {
  return (
    <Hub
      title="Reports"
      intro="Every report is calculated live from your transactions."
      groups={[
        { title: 'By period', items: [
          { icon: Calendar, label: 'Weekly Report', route: 'WeeklyReport' },
          { icon: Calendar, label: 'Monthly Report', route: 'MonthlyReport' },
          { icon: Calendar, label: 'Yearly Report', route: 'YearlyReport' },
          { icon: Activity, label: 'Spending Calendar', route: 'SpendingCalendar' },
        ] },
        { title: 'Breakdowns', items: [
          { icon: Layers, label: 'Category Report', route: 'CategoryReport' },
          { icon: TrendingUp, label: 'Income Report', route: 'IncomeReport' },
          { icon: TrendingDown, label: 'Expense Report', route: 'ExpenseReport' },
          { icon: Trophy, label: 'Top Expenses', route: 'TopExpenses' },
          { icon: CreditCard, label: 'Payment Methods', route: 'PaymentMethods' },
        ] },
        { title: 'Analysis', items: [
          { icon: Scale, label: 'Compare Months', route: 'CompareMonths' },
          { icon: Wallet, label: 'Cash Flow', route: 'CashFlow' },
          { icon: Coins, label: 'Month-end Forecast', route: 'Forecast' },
          { icon: Gauge, label: 'Financial Health', route: 'FinancialHealth' },
          { icon: Lightbulb, label: 'Insights', route: 'Insights' },
        ] },
      ]}
    />
  );
}
