import React from 'react';
import { Alert, View } from 'react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { addDays, daysBetween, prettyDate, todayStr } from '../../utils/date';

export default function UpcomingBillsScreen() {
  const nav = useNav();
  const { colors, recurring, fmt, payRecurring } = useApp();
  const today = todayStr();
  const due = recurring.filter((r) => r.type === 'expense' && r.nextDate <= addDays(today, 30)).sort((a, b) => (a.nextDate < b.nextDate ? -1 : 1));
  const total = due.reduce((s, r) => s + r.amount, 0);
  return (
    <Screen header={<Header title="Upcoming Bills" />}>
      <Card style={{ alignItems: 'center', marginBottom: 16 }}>
        <AppText variant="caption" muted>Due in the next 30 days</AppText>
        <AppText variant="number" adjustsFontSizeToFit numberOfLines={1}>{fmt(total)}</AppText>
        <AppText variant="caption" muted>{due.length} bill{due.length === 1 ? '' : 's'}</AppText>
      </Card>
      {due.length === 0 ? <EmptyState title="Nothing due" text="No bills in the next 30 days." /> : null}
      {due.map((r) => {
        const d = daysBetween(today, r.nextDate);
        const label = d < 0 ? `${-d} day${d === -1 ? '' : 's'} overdue` : d === 0 ? 'Due today' : `in ${d} day${d === 1 ? '' : 's'}`;
        return (
          <Card key={r.id} onPress={() => nav.navigate('RecurringDetails', { id: r.id })} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <AppText variant="bodyBold">{r.title}</AppText>
                <AppText variant="caption" color={d <= 0 ? colors.danger : colors.sub}>{prettyDate(r.nextDate)} · {label}</AppText>
              </View>
              <AppText variant="bodyBold" style={{ marginRight: 10 }}>{fmt(r.amount)}</AppText>
              <Button
                title="Pay"
                variant="accent"
                onPress={() =>
                  Alert.alert('Mark as paid?', `${r.title}: ${fmt(r.amount)} will be added as today's expense.`, [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Pay', onPress: () => payRecurring(r.id) },
                  ])
                }
                style={{ height: 38, paddingHorizontal: 16, borderRadius: 12 }}
              />
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}
