import React from 'react';
import { Alert, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Pencil, Trash2 } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState, SectionTitle } from '../../components/Rows';
import { KV, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function RecurringDetailsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'RecurringDetails'>>();
  const { colors, recurring, transactions, fmt, payRecurring, deleteRecurring } = useApp();
  const r = recurring.find((x) => x.id === params.id);
  if (!r) {
    return (
      <Screen header={<Header title="Recurring Payment" />}>
        <EmptyState title="Not found" text="This payment was deleted." />
      </Screen>
    );
  }
  const history = transactions.filter((t) => t.recurringId === r.id);
  const pay = () =>
    Alert.alert(r.type === 'income' ? 'Record income now?' : 'Mark as paid?', `A ${r.type} of ${fmt(r.amount)} dated today will be added to your transactions.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Confirm', onPress: () => { payRecurring(r.id); goSuccess(nav, 'Recorded', `${r.title} was added to your transactions.`); } },
    ]);
  const del = () =>
    Alert.alert('Delete recurring payment?', 'Past transactions stay untouched.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteRecurring(r.id); goSuccess(nav, 'Deleted', 'The recurring payment was removed.'); } },
    ]);
  return (
    <Screen header={<Header title="Recurring Payment" />}>
      <Card style={{ alignItems: 'center' }}>
        <AppText variant="h3">{r.title}</AppText>
        <AppText variant="number" color={r.type === 'income' ? colors.accent : colors.danger} adjustsFontSizeToFit numberOfLines={1}>
          {r.type === 'income' ? '+' : '-'}{fmt(r.amount)}
        </AppText>
        <AppText variant="caption" muted>{r.frequency}</AppText>
      </Card>
      <Card style={{ marginTop: 16, paddingVertical: 4 }}>
        <KV label="Next due" value={prettyDate(r.nextDate)} />
        <KV label="Category" value={r.category} />
        <KV label="Payment method" value={r.method} />
        <KV label="Note" value={r.note || '—'} />
      </Card>
      <View style={{ marginTop: 16 }}>
        <Button title={r.type === 'income' ? 'Record income now' : 'Mark as paid now'} variant="accent" onPress={pay} style={{ marginBottom: 10 }} />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Button title="Edit" variant="outline" icon={<Pencil size={17} color={colors.tint} />} onPress={() => nav.navigate('EditRecurring', { id: r.id })} style={{ flex: 1, height: 48 }} />
          <Button title="Delete" variant="danger" icon={<Trash2 size={17} color={colors.danger} />} onPress={del} style={{ flex: 1, height: 48 }} />
        </View>
      </View>
      <SectionTitle title="Recorded payments" />
      <TxList txs={history} emptyText="Nothing recorded yet. Use “Mark as paid now”." />
    </Screen>
  );
}
