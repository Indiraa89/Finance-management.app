import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { StatTriple, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { RootStackParamList } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';
import { totals } from '../../utils/reports';

export default function DayDetailsScreen() {
  const { params } = useRoute<RouteProp<RootStackParamList, 'DayDetails'>>();
  const { transactions } = useApp();
  const txs = transactions.filter((t) => t.date === params.date);
  return (
    <Screen header={<Header title={prettyDate(params.date)} />}>
      <StatTriple {...totals(txs)} />
      <SectionTitle title={`Transactions (${txs.length})`} />
      <TxList txs={txs} emptyText="Nothing was recorded on this day." />
    </Screen>
  );
}
