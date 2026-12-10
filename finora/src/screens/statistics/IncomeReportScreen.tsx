import React, { useState } from 'react';
import Card from '../../components/Card';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, KV, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { Range, rangeTxs } from '../../utils/finance';
import { sumByCategory, totals } from '../../utils/reports';

const RANGES = ['Week', 'Month', 'Year'] as const;

export default function IncomeReportScreen() {
  const nav = useNav();
  const { transactions, fmt, colors } = useApp();
  const [range, setRange] = useState<Range>('Month');
  const inc = rangeTxs(transactions, range).filter((t) => t.type === 'income');
  const total = totals(inc).income;
  return (
    <Screen header={<Header title="Income Report" />}>
      <Chips options={RANGES} value={range} onChange={setRange} />
      <Card style={{ paddingVertical: 4 }}>
        <KV label="Total income" value={fmt(total)} color={colors.accent} />
        <KV label="Number of payments" value={String(inc.length)} />
        <KV label="Average payment" value={fmt(inc.length ? total / inc.length : 0)} />
      </Card>
      <SectionTitle title="Sources" />
      <Card><BarList items={sumByCategory(inc, 'income')} onPressItem={(c) => nav.navigate('CategoryDetails', { category: c })} /></Card>
      <SectionTitle title="Payments" />
      <TxList txs={inc} limit={10} emptyText="No income in this period." />
    </Screen>
  );
}
