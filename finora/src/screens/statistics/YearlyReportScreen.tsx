import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, KV, StatTriple } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { MONTHS, todayStr } from '../../utils/date';
import { sumByCategory, totals, yearSeries } from '../../utils/reports';

export default function YearlyReportScreen() {
  const { colors, transactions, fmt } = useApp();
  const thisYear = Number(todayStr().slice(0, 4));
  const [year, setYear] = useState(thisYear);
  const txs = transactions.filter((t) => t.date.slice(0, 4) === String(year));
  const series = yearSeries(transactions, String(year));
  const Btn = ({ dir }: { dir: 1 | -1 }) => {
    const enabled = dir === -1 || year < thisYear;
    return (
      <Pressable onPress={() => enabled && setYear(year + dir)} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', opacity: enabled ? 1 : 0.35 }}>
        {dir === -1 ? <ChevronLeft size={20} color={colors.text} /> : <ChevronRight size={20} color={colors.text} />}
      </Pressable>
    );
  };
  return (
    <Screen header={<Header title="Yearly Report" />}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <Btn dir={-1} />
        <AppText variant="h3">{year}</AppText>
        <Btn dir={1} />
      </View>
      <StatTriple {...totals(txs)} />
      <SectionTitle title="Month by month" />
      <Card><BarChart data={series} /></Card>
      <SectionTitle title="Monthly totals" />
      <Card style={{ paddingVertical: 4 }}>
        {series.map((p, i) => (
          <KV key={MONTHS[i]} label={MONTHS[i]} value={`${fmt(p.income - p.expense, true)}`} color={p.income - p.expense >= 0 ? colors.accent : colors.danger} />
        ))}
      </Card>
      <SectionTitle title="Expenses by category" />
      <Card><BarList items={sumByCategory(txs, 'expense')} /></Card>
    </Screen>
  );
}
