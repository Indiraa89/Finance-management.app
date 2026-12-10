import React from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { daysInMonth, todayStr } from '../../utils/date';
import { budgetSpent } from '../../utils/finance';
import { clamp01 } from '../../utils/reports';

export default function ForecastScreen() {
  const { colors, fmt, monthExpense, monthIncome, balance, budgets, transactions } = useApp();
  const ym = todayStr().slice(0, 7);
  const dim = daysInMonth(ym);
  const day = Number(todayStr().slice(8, 10));
  const daily = monthExpense / Math.max(1, day);
  const projected = daily * dim;
  const remainingDays = dim - day;
  const monthly = budgets.filter((b) => b.period === 'Monthly');
  const limit = monthly.reduce((s, b) => s + b.limit, 0);
  const spentInBudgets = monthly.reduce((s, b) => s + budgetSpent(b, transactions), 0);
  const over = limit > 0 && projected > limit;
  return (
    <Screen header={<Header title="Month-end Forecast" />}>
      <Card style={{ alignItems: 'center' }}>
        <AppText variant="caption" muted>Projected expenses by month end</AppText>
        <AppText variant="number" color={over ? colors.danger : colors.text} adjustsFontSizeToFit numberOfLines={1}>{fmt(projected)}</AppText>
        <AppText variant="caption" muted>{remainingDays} days left · based on your average daily spending</AppText>
      </Card>
      <SectionTitle title="Progress" />
      <Card>
        <AppText variant="label" style={{ marginBottom: 6 }}>Spent so far vs projection</AppText>
        <ProgressBar progress={projected > 0 ? monthExpense / projected : 0} />
        {limit > 0 ? (
          <View style={{ marginTop: 16 }}>
            <AppText variant="label" style={{ marginBottom: 6 }}>Projection vs monthly budgets ({fmt(limit)})</AppText>
            <ProgressBar progress={clamp01(projected / limit)} color={over ? colors.danger : colors.accent} />
            <AppText variant="caption" color={over ? colors.danger : colors.accent} style={{ marginTop: 6 }}>
              {over ? `You may exceed your budgets by ${fmt(projected - limit)}.` : `You should stay ${fmt(limit - projected)} under your budgets.`}
            </AppText>
          </View>
        ) : null}
      </Card>
      <SectionTitle title="Numbers" />
      <Card style={{ paddingVertical: 4 }}>
        <KV label="Average per day" value={fmt(daily)} />
        <KV label="Spent this month" value={fmt(monthExpense)} />
        <KV label="Income this month" value={fmt(monthIncome)} />
        <KV label="Spent inside budgets" value={fmt(spentInBudgets)} />
        <KV label="Balance now" value={fmt(balance)} />
        <KV label="Balance at month end (est.)" value={fmt(balance - Math.max(0, projected - monthExpense))} />
      </Card>
      <AppText variant="caption" muted style={{ marginTop: 10 }}>This is a simple straight-line estimate, not financial advice.</AppText>
    </Screen>
  );
}
