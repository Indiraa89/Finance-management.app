import React from 'react';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { monthlyEquivalent } from '../../utils/reports';

export default function SubscriptionsSummaryScreen() {
  const { colors, recurring, fmt, monthIncome } = useApp();
  const exp = recurring.filter((r) => r.type === 'expense');
  const monthly = exp.reduce((s, r) => s + monthlyEquivalent(r), 0);
  const items = exp.map((r) => ({ name: r.title, value: monthlyEquivalent(r) })).sort((a, b) => b.value - a.value);
  const incomeMonthly = recurring.filter((r) => r.type === 'income').reduce((s, r) => s + monthlyEquivalent(r), 0);
  return (
    <Screen header={<Header title="Recurring Costs" />}>
      <Card style={{ alignItems: 'center' }}>
        <AppText variant="caption" muted>Fixed costs per month</AppText>
        <AppText variant="number" color={colors.danger} adjustsFontSizeToFit numberOfLines={1}>{fmt(monthly)}</AppText>
        <AppText variant="caption" muted>{fmt(monthly * 12)} per year</AppText>
      </Card>
      <SectionTitle title="Per payment (monthly equivalent)" />
      <Card><BarList items={items} colorOf={() => colors.tint} /></Card>
      <SectionTitle title="Compared with income" />
      <Card style={{ paddingVertical: 4 }}>
        <KV label="Recurring income / month" value={fmt(incomeMonthly)} color={colors.accent} />
        <KV label="Recurring costs / month" value={fmt(monthly)} color={colors.danger} />
        <KV label="Left after fixed costs" value={fmt(incomeMonthly - monthly, true)} />
        <KV label="Fixed costs vs this month's income" value={monthIncome > 0 ? `${Math.round((monthly / monthIncome) * 100)}%` : '—'} />
      </Card>
    </Screen>
  );
}
