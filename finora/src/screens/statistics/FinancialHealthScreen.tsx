import React from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import { DonutChart } from '../../components/Charts';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { budgetSpent } from '../../utils/finance';
import { clamp01 } from '../../utils/reports';

export default function FinancialHealthScreen() {
  const { colors, monthIncome, monthExpense, budgets, transactions, goals, debts, balance, totalSaved } = useApp();
  const net = monthIncome - monthExpense;
  const savingsScore = monthIncome > 0 ? clamp01(net / monthIncome / 0.2) : 0;
  const monthly = budgets.filter((b) => b.period === 'Monthly');
  const underCount = monthly.filter((b) => budgetSpent(b, transactions) <= b.limit).length;
  const budgetScore = monthly.length ? underCount / monthly.length : 0.5;
  const goalScore = goals.length ? goals.reduce((s, g) => s + clamp01(g.current / g.target), 0) / goals.length : 0;
  const owe = debts.filter((d) => d.kind === 'owe').reduce((s, d) => s + (d.total - d.paid), 0);
  const assets = Math.max(1, balance + totalSaved);
  const debtScore = 1 - clamp01(owe / assets);
  const score = Math.round(savingsScore * 40 + budgetScore * 30 + goalScore * 20 + debtScore * 10);
  const label = score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : score >= 40 ? 'Fair' : 'Needs attention';
  const col = score >= 60 ? colors.accent : score >= 40 ? colors.warn : colors.danger;
  const Row = ({ title, hint, value, weight }: { title: string; hint: string; value: number; weight: number }) => (
    <View style={{ marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
        <AppText variant="bodyBold">{title}</AppText>
        <AppText variant="caption" muted>{Math.round(value * weight)} / {weight} pts</AppText>
      </View>
      <ProgressBar progress={value} color={col} />
      <AppText variant="caption" muted style={{ marginTop: 4 }}>{hint}</AppText>
    </View>
  );
  return (
    <Screen header={<Header title="Financial Health" />}>
      <Card style={{ alignItems: 'center' }}>
        <DonutChart size={170} stroke={18} segments={[{ value: score, color: col }, { value: 100 - score, color: 'transparent' }]}>
          <AppText variant="h1">{score}</AppText>
          <AppText variant="caption" muted>out of 100</AppText>
        </DonutChart>
        <AppText variant="h3" color={col} style={{ marginTop: 10 }}>{label}</AppText>
      </Card>
      <SectionTitle title="How the score is built" />
      <Card>
        <Row title="Savings rate" weight={40} value={savingsScore} hint={`Saving ${monthIncome > 0 ? Math.round((net / monthIncome) * 100) : 0}% of income this month (20% = full points)`} />
        <Row title="Budget discipline" weight={30} value={budgetScore} hint={`${underCount} of ${monthly.length} monthly budgets within the limit`} />
        <Row title="Savings goals" weight={20} value={goalScore} hint="Average progress across your goals" />
        <Row title="Debt load" weight={10} value={debtScore} hint="Debts you owe compared with balance + savings" />
      </Card>
      <AppText variant="caption" muted>The formula is a simple demo model, not a credit score or financial advice.</AppText>
    </Screen>
  );
}
