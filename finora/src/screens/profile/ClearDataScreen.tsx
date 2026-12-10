import React from 'react';
import { Alert } from 'react-native';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';

export default function ClearDataScreen() {
  const nav = useNav();
  const { clearData, colors } = useApp();
  const ask = (scope: 'transactions' | 'all', title: string, text: string, done: string) =>
    Alert.alert(title, text, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { clearData(scope); goSuccess(nav, 'Data cleared', done); } },
    ]);
  return (
    <Screen header={<Header title="Clear Data" />}>
      <Banner tone="error" text="These actions cannot be undone. Export a backup first if you may need your data. Your account and settings are kept." />
      <Button
        title="Delete all transactions"
        variant="danger"
        onPress={() => ask('transactions', 'Delete all transactions?', 'Balance and statistics will be recalculated from zero.', 'All transactions were deleted.')}
        style={{ marginBottom: 12 }}
      />
      <Button
        title="Delete everything"
        variant="danger"
        onPress={() => ask('all', 'Delete everything?', 'Transactions, budgets, goals, recurring payments, debts and notifications will be removed.', 'All app data was deleted.')}
        style={{ borderColor: colors.danger }}
      />
    </Screen>
  );
}
