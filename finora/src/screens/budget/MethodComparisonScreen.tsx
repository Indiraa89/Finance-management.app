import React from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import { DonutChart } from '../../components/Charts';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { sumByMethod, totals } from '../../utils/reports';

const COLORS = ['#3B82F6', '#22C55E', '#F97316', '#8B5CF6', '#EC4899'];

export default function MethodComparisonScreen() {
  const { transactions, fmt } = useApp();
  const data = sumByMethod(transactions).filter((d) => d.expense > 0).sort((a, b) => b.expense - a.expense);
  const total = totals(transactions).expense;
  return (
    <Screen header={<Header title="Method Comparison" />}>
      <Card style={{ alignItems: 'center' }}>
        {data.length === 0 ? (
          <AppText variant="body" muted center>No expenses to compare yet.</AppText>
        ) : (
          <DonutChart segments={data.map((d, i) => ({ value: d.expense, color: COLORS[i % COLORS.length] }))}>
            <AppText variant="caption" muted>Total spent</AppText>
            <AppText variant="h3">{fmt(total)}</AppText>
          </DonutChart>
        )}
      </Card>
      <SectionTitle title="Share of spending" />
      <Card>
        {data.map((d, i) => (
          <View key={d.name} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 9 }}>
            <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS[i % COLORS.length], marginRight: 10 }} />
            <AppText variant="bodyBold" style={{ flex: 1 }}>{d.name}</AppText>
            <AppText variant="caption" muted style={{ marginRight: 12 }}>{total > 0 ? ((d.expense / total) * 100).toFixed(1) : 0}%</AppText>
            <AppText variant="bodyBold">{fmt(d.expense)}</AppText>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
