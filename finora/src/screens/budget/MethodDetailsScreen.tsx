import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, StatTriple, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { RootStackParamList } from '../../navigation/NavTypes';
import { todayStr } from '../../utils/date';
import { sumByCategory, totals, yearSeries } from '../../utils/reports';

export default function MethodDetailsScreen() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'MethodDetails'>>();
  const { transactions } = useApp();
  const txs = transactions.filter((t) => t.method === params.method);
  return (
    <Screen header={<Header title={params.method} />}>
      <StatTriple {...totals(txs)} />
      <SectionTitle title="This year by month" />
      <Card><BarChart data={yearSeries(txs, todayStr().slice(0, 4))} /></Card>
      <SectionTitle title="Spending by category" />
      <Card><BarList items={sumByCategory(txs, 'expense')} /></Card>
      <SectionTitle title="Transactions" />
      <TxList txs={txs} limit={15} emptyText="Nothing was paid this way yet." />
    </Screen>
  );
}
