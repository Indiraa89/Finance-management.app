import React from 'react';
import { Alert, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Plus, Trash2 } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { DonutChart } from '../../components/Charts';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState, SectionTitle } from '../../components/Rows';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function DebtDetailsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'DebtDetails'>>();
  const { colors, debts, fmt, deleteDebt } = useApp();
  const d = debts.find((x) => x.id === params.id);
  if (!d) {
    return (
      <Screen header={<Header title="Debt" />}>
        <EmptyState title="Not found" text="This debt was deleted." />
      </Screen>
    );
  }
  const remaining = Math.max(0, d.total - d.paid);
  const ratio = d.total > 0 ? Math.min(1, d.paid / d.total) : 0;
  const del = () =>
    Alert.alert('Delete debt?', 'Transactions created by its payments stay in your history.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteDebt(d.id); goSuccess(nav, 'Debt deleted', 'The debt was removed.'); } },
    ]);
  return (
    <Screen
      header={<Header title={d.person} />}
      footer={
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {remaining > 0 ? (
            <Button title={d.kind === 'owe' ? 'Add Payment' : 'Record Received'} variant="accent" icon={<Plus size={18} color={colors.onAccent} />} onPress={() => nav.navigate('AddDebtPayment', { id: d.id })} style={{ flex: 1 }} />
          ) : null}
          <Button title="Delete" variant="danger" icon={<Trash2 size={17} color={colors.danger} />} onPress={del} style={{ flex: remaining > 0 ? 0.6 : 1 }} />
        </View>
      }
    >
      <Card style={{ alignItems: 'center' }}>
        <DonutChart size={170} stroke={18} segments={[{ value: ratio, color: colors.accent }, { value: 1 - ratio, color: 'transparent' }]}>
          <AppText variant="h2">{Math.round(ratio * 100)}%</AppText>
          <AppText variant="caption" muted>{remaining === 0 ? 'settled' : 'paid'}</AppText>
        </DonutChart>
      </Card>
      <Card style={{ marginTop: 16, paddingVertical: 4 }}>
        <KV label="Direction" value={d.kind === 'owe' ? 'I owe' : 'Owes me'} />
        <KV label="Total" value={fmt(d.total)} />
        <KV label="Paid" value={fmt(d.paid)} color={colors.accent} />
        <KV label="Remaining" value={fmt(remaining)} color={remaining > 0 ? colors.danger : colors.accent} />
        <KV label="Due date" value={prettyDate(d.dueDate)} />
        <KV label="Note" value={d.note || '—'} />
      </Card>
      <SectionTitle title="Payments" />
      {d.payments.length === 0 ? <AppText variant="body" muted center>No payments yet.</AppText> : null}
      {d.payments.map((p) => (
        <View key={p.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
          <View>
            <AppText variant="bodyBold">{p.source}</AppText>
            <AppText variant="caption" muted>{prettyDate(p.date)}</AppText>
          </View>
          <AppText variant="bodyBold" color={colors.accent}>{fmt(p.amount)}</AppText>
        </View>
      ))}
    </Screen>
  );
}
