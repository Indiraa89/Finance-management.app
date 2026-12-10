import React, { useState } from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState } from '../../components/Rows';
import TransactionCard from '../../components/TransactionCard';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { Range, rangeTxs } from '../../utils/finance';

const RANGES = ['Week', 'Month', 'Year'] as const;

export default function TopExpensesScreen() {
  const nav = useNav();
  const { transactions, colors } = useApp();
  const [range, setRange] = useState<Range>('Month');
  const top = rangeTxs(transactions, range).filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 10);
  return (
    <Screen header={<Header title="Top Expenses" />}>
      <Chips options={RANGES} value={range} onChange={setRange} />
      {top.length === 0 ? <EmptyState title="No expenses" text="Nothing spent in this period." /> : null}
      {top.map((t, i) => (
        <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <AppText variant="h3" color={colors.tint} style={{ width: 34 }}>{i + 1}</AppText>
          <View style={{ flex: 1 }}>
            <TransactionCard tx={t} onPress={() => nav.navigate('TransactionDetails', { id: t.id })} />
          </View>
        </View>
      ))}
    </Screen>
  );
}
