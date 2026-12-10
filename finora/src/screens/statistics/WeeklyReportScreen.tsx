import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, StatTriple, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { prettyDate } from '../../utils/date';
import { daySeries, sumByCategory, totals, txsBetween, weekBounds } from '../../utils/reports';

export default function WeeklyReportScreen() {
  const { colors, transactions } = useApp();
  const [offset, setOffset] = useState(0);
  const { start, end } = weekBounds(offset);
  const txs = txsBetween(transactions, start, end);
  const Btn = ({ dir }: { dir: 1 | -1 }) => {
    const enabled = dir === 1 || offset > 0;
    return (
      <Pressable onPress={() => enabled && setOffset(offset + (dir === 1 ? 1 : -1))} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', opacity: enabled ? 1 : 0.35 }}>
        {dir === 1 ? <ChevronLeft size={20} color={colors.text} /> : <ChevronRight size={20} color={colors.text} />}
      </Pressable>
    );
  };
  return (
    <Screen header={<Header title="Weekly Report" />}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <Btn dir={1} />
        <AppText variant="bodyBold">{prettyDate(start)} – {prettyDate(end)}</AppText>
        <Btn dir={-1} />
      </View>
      <StatTriple {...totals(txs)} />
      <SectionTitle title="Day by day" />
      <Card><BarChart data={daySeries(transactions, start, end)} /></Card>
      <SectionTitle title="Expenses by category" />
      <Card><BarList items={sumByCategory(txs, 'expense')} /></Card>
      <SectionTitle title="Transactions" />
      <TxList txs={txs} limit={8} emptyText="No transactions in this week." />
    </Screen>
  );
}
