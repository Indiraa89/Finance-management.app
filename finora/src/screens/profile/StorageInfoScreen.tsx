import React from 'react';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';

export default function StorageInfoScreen() {
  const { transactions, budgets, goals, recurring, debts, notifications, feedback } = useApp();
  const bytes = JSON.stringify({ transactions, budgets, goals, recurring, debts, notifications, feedback }).length;
  return (
    <Screen header={<Header title="Storage Info" />}>
      <Card style={{ paddingVertical: 4 }}>
        <KV label="Transactions" value={String(transactions.length)} />
        <KV label="Budgets" value={String(budgets.length)} />
        <KV label="Savings goals" value={String(goals.length)} />
        <KV label="Recurring payments" value={String(recurring.length)} />
        <KV label="Debts" value={String(debts.length)} />
        <KV label="Notifications" value={String(notifications.length)} />
        <KV label="Feedback entries" value={String(feedback.length)} />
        <KV label="Approximate size" value={`${(bytes / 1024).toFixed(1)} KB`} />
      </Card>
      <Banner text="Data is stored with AsyncStorage on this device only. Clearing the app's data in Android settings or uninstalling the app removes it." />
    </Screen>
  );
}
