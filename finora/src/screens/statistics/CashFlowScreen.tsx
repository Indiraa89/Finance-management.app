import React, { useState } from 'react';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { KV, StatTriple } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { buildSeries, Range, rangeTxs } from '../../utils/finance';
import { totals } from '../../utils/reports';

const RANGES = ['Week', 'Month', 'Year'] as const;

export default function CashFlowScreen() {
  const { colors, transactions, fmt, balance } = useApp();
  const [range, setRange] = useState<Range>('Month');
  const series = buildSeries(transactions, range);
  const t = totals(rangeTxs(transactions, range));
  return (
    <Screen header={<Header title="Cash Flow" />}>
      <Chips options={RANGES} value={range} onChange={setRange} />
      <StatTriple {...t} />
      <SectionTitle title="Income vs expenses" />
      <Card><BarChart data={series} /></Card>
      <SectionTitle title="Net by period" />
      <Card style={{ paddingVertical: 4 }}>
        {series.map((p, i) => (
          <KV key={`${p.label}${i}`} label={p.label} value={fmt(p.income - p.expense, true)} color={p.income - p.expense >= 0 ? colors.accent : colors.danger} />
        ))}
      </Card>
      <SectionTitle title="Current balance" />
      <Card><KV label="Total balance now" value={fmt(balance)} /></Card>
    </Screen>
  );
}
