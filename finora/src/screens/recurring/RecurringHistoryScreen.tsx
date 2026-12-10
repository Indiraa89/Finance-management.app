import React from 'react';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { StatTriple, TxList } from '../../components/ReportKit';
import { SectionTitle } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { totals } from '../../utils/reports';

export default function RecurringHistoryScreen() {
  const { transactions } = useApp();
  const txs = transactions.filter((t) => t.recurringId);
  return (
    <Screen header={<Header title="Recurring History" />}>
      <StatTriple {...totals(txs)} />
      <SectionTitle title="Recorded recurring payments" />
      <TxList txs={txs} limit={50} emptyText="Use “Mark as paid” on a recurring payment to see it here." />
    </Screen>
  );
}
