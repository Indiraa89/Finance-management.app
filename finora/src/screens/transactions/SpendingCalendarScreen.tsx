import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { MonthNav } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { daysInMonth, todayStr, WEEKDAYS } from '../../utils/date';
import { totals, txsInMonth } from '../../utils/reports';

export default function SpendingCalendarScreen() {
  const nav = useNav();
  const { colors, transactions, fmt } = useApp();
  const [ym, setYm] = useState(todayStr().slice(0, 7));
  const txs = txsInMonth(transactions, ym);
  const dim = daysInMonth(ym);
  const [y, m] = ym.split('-').map(Number);
  const offset = new Date(y, m - 1, 1).getDay();
  const spent: number[] = Array.from({ length: dim }, (_, i) => {
    const d = `${ym}-${String(i + 1).padStart(2, '0')}`;
    return totals(txs.filter((t) => t.date === d)).expense;
  });
  const max = Math.max(1, ...spent);
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];
  const today = todayStr();
  return (
    <Screen header={<Header title="Spending Calendar" />}>
      <MonthNav ym={ym} onChange={setYm} />
      <Card>
        <View style={{ flexDirection: 'row', marginBottom: 6 }}>
          {WEEKDAYS.map((w) => (
            <AppText key={w} variant="caption" muted center style={{ width: `${100 / 7}%` }}>{w}</AppText>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {cells.map((d, i) => {
            if (d === null) return <View key={`e${i}`} style={{ width: `${100 / 7}%`, height: 46 }} />;
            const date = `${ym}-${String(d).padStart(2, '0')}`;
            const v = spent[d - 1];
            const isFuture = date > today;
            return (
              <Pressable key={date} disabled={isFuture} onPress={() => nav.navigate('DayDetails', { date })} style={{ width: `${100 / 7}%`, height: 46, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: v > 0 ? colors.danger : 'transparent', opacity: v > 0 ? 0.2 + 0.8 * (v / max) : 1, borderWidth: date === today ? 2 : 0, borderColor: colors.tint }} />
                <AppText variant="caption" color={isFuture ? colors.sub : colors.text} style={{ position: 'absolute', fontWeight: v > 0 ? '800' : '400' }}>{d}</AppText>
              </Pressable>
            );
          })}
        </View>
      </Card>
      <AppText variant="caption" muted center style={{ marginTop: 12 }}>
        Darker days = more spent. Total this month: {fmt(spent.reduce((s, x) => s + x, 0))}. Tap a day for details.
      </AppText>
    </Screen>
  );
}
