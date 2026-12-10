import React, { useState } from 'react';
import Card from '../../components/Card';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, StatTriple } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { Range, rangeTxs } from '../../utils/finance';
import { sumByCategory, totals } from '../../utils/reports';

const RANGES = ['Week', 'Month', 'Year'] as const;

export default function CategoryReportScreen() {
  const nav = useNav();
  const { transactions } = useApp();
  const [range, setRange] = useState<Range>('Month');
  const txs = rangeTxs(transactions, range);
  return (
    <Screen header={<Header title="Category Report" />}>
      <Chips options={RANGES} value={range} onChange={setRange} />
      <StatTriple {...totals(txs)} />
      <SectionTitle title="Expenses · tap a category" />
      <Card><BarList items={sumByCategory(txs, 'expense')} onPressItem={(c) => nav.navigate('CategoryDetails', { category: c })} /></Card>
      <SectionTitle title="Income sources" />
      <Card><BarList items={sumByCategory(txs, 'income')} onPressItem={(c) => nav.navigate('CategoryDetails', { category: c })} /></Card>
    </Screen>
  );
}
