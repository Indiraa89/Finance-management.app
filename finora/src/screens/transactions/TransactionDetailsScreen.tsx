import React from 'react';
import { Alert, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Pencil, Trash2 } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import { EmptyState } from '../../components/Rows';
import Screen from '../../components/Screen';
import { getCategory } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function TransactionDetailsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'TransactionDetails'>>();
  const { colors, transactions, fmt, deleteTransaction } = useApp();
  const tx = transactions.find((t) => t.id === params.id);

  if (!tx) {
    return (
      <Screen header={<Header title="Transaction" />}>
        <EmptyState title="Transaction not found" text="It may have been deleted." />
      </Screen>
    );
  }

  const cat = getCategory(tx.category);
  const Icon = cat.icon;
  const isIncome = tx.type === 'income';

  const confirmDelete = () =>
    Alert.alert('Delete transaction?', `"${tx.title}" will be removed and your balance and statistics will be recalculated.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTransaction(tx.id);
          goSuccess(nav, 'Transaction deleted', 'Your balance and statistics were updated.');
        },
      },
    ]);

  const Row = ({ label, value }: { label: string; value: string }) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <AppText variant="body" muted>{label}</AppText>
      <AppText variant="bodyBold">{value}</AppText>
    </View>
  );

  return (
    <Screen
      header={<Header title="Transaction Details" />}
      footer={
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Button title="Edit Transaction" variant="primary" icon={<Pencil size={18} color={colors.onPrimary} />} onPress={() => nav.navigate('AddTransaction', { id: tx.id })} style={{ flex: 1 }} />
          <Button title="Delete" variant="danger" icon={<Trash2 size={18} color={colors.danger} />} onPress={confirmDelete} style={{ flex: 0.6 }} />
        </View>
      }
    >
      <Card style={{ alignItems: 'center', paddingVertical: 26 }}>
        <View style={{ width: 66, height: 66, borderRadius: 22, backgroundColor: cat.color + '22', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={32} color={cat.color} />
        </View>
        <AppText variant="h3" style={{ marginTop: 14 }}>{tx.title}</AppText>
        <AppText variant="number" color={isIncome ? colors.accent : colors.danger} style={{ marginTop: 6 }}>
          {isIncome ? '+' : '-'}{fmt(tx.amount)}
        </AppText>
      </Card>
      <Card style={{ marginTop: 16, paddingVertical: 4 }}>
        <Row label="Type" value={isIncome ? 'Income' : 'Expense'} />
        <Row label="Category" value={tx.category} />
        <Row label="Date" value={prettyDate(tx.date)} />
        <Row label="Payment method" value={tx.method} />
        <View style={{ paddingVertical: 12 }}>
          <AppText variant="body" muted>Description</AppText>
          <AppText variant="body" style={{ marginTop: 4 }}>{tx.note || 'No description'}</AppText>
        </View>
      </Card>
    </Screen>
  );
}
