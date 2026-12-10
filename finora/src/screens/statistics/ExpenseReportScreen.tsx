import React, { useState } from 'react';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { buildSeries, Range, rangeTxs } from '../../utils/finance';
import { sumByCategory, totals } from '../../utils/reports';

const RANGES = ['Week', 'Month', 'Year'] as const;

export default function ExpenseReportScreen() {
  const nav = useNav();
  const { transactions, fmt, colors } = useApp();
  const [range, setRange] = useState<Range>('Month');
  const exp = rangeTxs(transactions, range).filter((t) => t.type === 'expense');
  const total = totals(exp).expense;
  return (
    <Screen header={<Header title="Expense Report" />}>
      <Chips options={RANGES} value={range} onChange={setRange} />
      <Card><BarChart data={buildSeries(transactions, range)} showIncome={false} /></Card>
      <Card style={{ marginTop: 16, paddingVertical: 4 }}>
        <KV label="Total expenses" value={fmt(total)} color={colors.danger} />
        <KV label="Number of expenses" value={String(exp.length)} />
        <KV label="Average expense" value={fmt(exp.length ? total / exp.length : 0)} />
      </Card>
      <SectionTitle title="By category" />
      <Card><BarList items={sumByCategory(exp, 'expense')} onPressItem={(c) => nav.navigate('CategoryDetails', { category: c })} /></Card>
    </Screen>
  );
}
