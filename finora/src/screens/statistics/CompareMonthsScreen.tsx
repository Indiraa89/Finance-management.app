import React, { useState } from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { MonthNav } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { monthLabel, shiftMonthKey, todayStr } from '../../utils/date';
import { sumByCategory, totals, txsInMonth } from '../../utils/reports';

export default function CompareMonthsScreen() {
  const { colors, transactions, fmt } = useApp();
  const [ym, setYm] = useState(todayStr().slice(0, 7));
  const prev = shiftMonthKey(ym, -1);
  const cur = txsInMonth(transactions, ym);
  const old = txsInMonth(transactions, prev);
  const a = sumByCategory(cur, 'expense');
  const b = sumByCategory(old, 'expense');
  const names = Array.from(new Set([...a.map((x) => x.name), ...b.map((x) => x.name)]));
  const val = (list: { name: string; value: number }[], n: string) => list.find((x) => x.name === n)?.value ?? 0;
  const tc = totals(cur).expense;
  const to = totals(old).expense;
  const delta = (c: number, o: number) => (o === 0 ? (c === 0 ? '0%' : 'new') : `${c >= o ? '+' : ''}${(((c - o) / o) * 100).toFixed(0)}%`);
  const color = (c: number, o: number) => (c > o ? colors.danger : c < o ? colors.accent : colors.sub);
  return (
    <Screen header={<Header title="Compare Months" />}>
      <MonthNav ym={ym} onChange={setYm} />
      <Card>
        <View style={{ flexDirection: 'row' }}>
          <View style={{ flex: 1 }}>
            <AppText variant="caption" muted>{monthLabel(prev)}</AppText>
            <AppText variant="h3">{fmt(to)}</AppText>
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="caption" muted>{monthLabel(ym)}</AppText>
            <AppText variant="h3">{fmt(tc)}</AppText>
          </View>
          <View style={{ alignItems: 'flex-end', justifyContent: 'center' }}>
            <AppText variant="h3" color={color(tc, to)}>{delta(tc, to)}</AppText>
          </View>
        </View>
      </Card>
      <SectionTitle title="Expenses by category" />
      <Card style={{ paddingVertical: 4 }}>
        {names.length === 0 ? <AppText variant="body" muted center>No expenses in these months.</AppText> : null}
        {names.map((n) => (
          <View key={n} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <AppText variant="bodyBold" style={{ flex: 1 }}>{n}</AppText>
            <AppText variant="caption" muted style={{ marginRight: 10 }}>{fmt(val(b, n))} → {fmt(val(a, n))}</AppText>
            <AppText variant="label" color={color(val(a, n), val(b, n))} style={{ width: 50, textAlign: 'right' }}>{delta(val(a, n), val(b, n))}</AppText>
          </View>
        ))}
      </Card>
    </Screen>
  );
}
