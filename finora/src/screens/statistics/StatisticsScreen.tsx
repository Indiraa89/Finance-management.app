import React, { useState } from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { BarChart, DonutChart } from '../../components/Charts';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import { SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import { getCategory } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { daysBetween, todayStr } from '../../utils/date';
import { buildSeries, categoryBreakdown, Range, rangeTxs } from '../../utils/finance';

const RANGES = ['Week', 'Month', 'Year'] as const;

export default function StatisticsScreen() {
  const nav = useNav();
  const { colors, transactions, fmt } = useApp();
  const [range, setRange] = useState<Range>('Month');
  const today = todayStr();

  const txs = rangeTxs(transactions, range);
  const series = buildSeries(transactions, range);
  const income = txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const net = income - expense;
  const breakdown = categoryBreakdown(txs);
  const days = range === 'Week' ? 7 : range === 'Month' ? Number(today.slice(8, 10)) : daysBetween(`${today.slice(0, 4)}-01-01`, today) + 1;
  const biggest = txs.filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  const savingsRate = income > 0 ? Math.round((net / income) * 100) : 0;

  const Stat = ({ label, value, color }: { label: string; value: string; color?: string }) => (
    <View style={{ flex: 1 }}>
      <AppText variant="caption" muted>{label}</AppText>
      <AppText variant="bodyBold" color={color} style={{ marginTop: 2 }} numberOfLines={1} adjustsFontSizeToFit>{value}</AppText>
    </View>
  );

  return (
    <Screen tab header={<Header title="Statistics" showBack={false} />}>
      <Chips options={RANGES} value={range} onChange={setRange} />

      <Card style={{ marginTop: 4 }}>
        <View style={{ flexDirection: 'row' }}>
          <Stat label="Income" value={fmt(income)} color={colors.accent} />
          <Stat label="Expenses" value={fmt(expense)} color={colors.danger} />
          <Stat label="Net" value={fmt(net, true)} color={net >= 0 ? colors.accent : colors.danger} />
        </View>
      </Card>

      <SectionTitle title="Income vs Expenses" />
      <Card>
        <BarChart data={series} />
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 18 }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent, marginRight: 6 }} />
            <AppText variant="caption" muted>Income</AppText>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.danger, marginRight: 6 }} />
            <AppText variant="caption" muted>Expenses</AppText>
          </View>
        </View>
      </Card>

      <SectionTitle title="Spending by category" />
      <Card>
        {breakdown.length === 0 ? (
          <AppText variant="body" muted center>No expenses in this period.</AppText>
        ) : (
          <>
            <View style={{ alignItems: 'center', marginBottom: 16 }}>
              <DonutChart segments={breakdown.map((b) => ({ value: b.value, color: getCategory(b.name).color }))}>
                <AppText variant="caption" muted>Total</AppText>
                <AppText variant="h3">{fmt(expense)}</AppText>
              </DonutChart>
            </View>
            {breakdown.map((b) => {
              const cat = getCategory(b.name);
              const pct = expense > 0 ? (b.value / expense) * 100 : 0;
              return (
                <View key={b.name} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}>
                  <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: cat.color, marginRight: 10 }} />
                  <AppText variant="bodyBold" style={{ flex: 1 }}>{b.name}</AppText>
                  <AppText variant="caption" muted style={{ marginRight: 12 }}>{pct.toFixed(1)}%</AppText>
                  <AppText variant="bodyBold">{fmt(b.value)}</AppText>
                </View>
              );
            })}
          </>
        )}
      </Card>

      <SectionTitle title="Overview" />
      <Card>
        <View style={{ flexDirection: 'row', marginBottom: 14 }}>
          <Stat label="Transactions" value={String(txs.length)} />
          <Stat label="Avg. daily spend" value={fmt(expense / Math.max(1, days))} />
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Stat label="Savings rate" value={`${savingsRate}%`} color={savingsRate >= 0 ? colors.accent : colors.danger} />
          <Stat label="Largest expense" value={biggest ? `${biggest.title} · ${fmt(biggest.amount)}` : '—'} />
        </View>
      </Card>
      <Button title="All reports" variant="outline" onPress={() => nav.navigate('ReportsHub')} style={{ marginTop: 20 }} />
    </Screen>
  );
}
