import React, { useState } from 'react';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, KV, MonthNav, StatTriple, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { daysInMonth, todayStr } from '../../utils/date';
import { sumByCategory, totals, txsInMonth } from '../../utils/reports';

export default function MonthlyReportScreen() {
  const nav = useNav();
  const { transactions, fmt } = useApp();
  const [ym, setYm] = useState(todayStr().slice(0, 7));
  const txs = txsInMonth(transactions, ym);
  const t = totals(txs);
  const cats = sumByCategory(txs, 'expense');
  const days = ym === todayStr().slice(0, 7) ? Number(todayStr().slice(8, 10)) : daysInMonth(ym);
  const biggest = txs.filter((x) => x.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  const rate = t.income > 0 ? Math.round((t.net / t.income) * 100) : 0;
  return (
    <Screen header={<Header title="Monthly Report" />}>
      <MonthNav ym={ym} onChange={setYm} />
      <StatTriple {...t} />
      <SectionTitle title="Expenses by category" />
      <Card><BarList items={cats} onPressItem={(c) => nav.navigate('CategoryDetails', { category: c })} /></Card>
      <SectionTitle title="Highlights" />
      <Card style={{ paddingVertical: 4 }}>
        <KV label="Transactions" value={String(txs.length)} />
        <KV label="Average daily expense" value={fmt(t.expense / Math.max(1, days))} />
        <KV label="Savings rate" value={`${rate}%`} />
        <KV label="Largest expense" value={biggest ? `${biggest.title} · ${fmt(biggest.amount)}` : '—'} />
      </Card>
      <SectionTitle title="Latest transactions" />
      <TxList txs={txs} limit={5} emptyText="No transactions in this month." />
    </Screen>
  );
}
