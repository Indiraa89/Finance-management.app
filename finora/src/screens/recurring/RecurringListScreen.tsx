import React from 'react';
import { Pressable, View } from 'react-native';
import { Plus, Repeat } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState } from '../../components/Rows';
import { getCategory } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function RecurringListScreen() {
  const nav = useNav();
  const { colors, recurring, fmt } = useApp();
  const list = [...recurring].sort((a, b) => (a.nextDate < b.nextDate ? -1 : 1));
  return (
    <Screen
      header={
        <Header
          title="Recurring Payments"
          right={
            <Pressable onPress={() => nav.navigate('AddRecurring')} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={22} color={colors.onAccent} />
            </Pressable>
          }
        />
      }
    >
      <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
        <Button title="Upcoming" variant="outline" onPress={() => nav.navigate('UpcomingBills')} style={{ flex: 1, height: 44 }} />
        <Button title="Costs" variant="outline" onPress={() => nav.navigate('SubscriptionsSummary')} style={{ flex: 1, height: 44 }} />
        <Button title="History" variant="outline" onPress={() => nav.navigate('RecurringHistory')} style={{ flex: 1, height: 44 }} />
      </View>
      {list.length === 0 ? <EmptyState title="No recurring payments" text="Tap + to add rent, subscriptions or salary." /> : null}
      {list.map((r) => {
        const cat = getCategory(r.category);
        const Icon = cat.icon;
        return (
          <Card key={r.id} onPress={() => nav.navigate('RecurringDetails', { id: r.id })} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: cat.color + '22', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Icon size={21} color={cat.color} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="bodyBold">{r.title}</AppText>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Repeat size={12} color={colors.sub} />
                  <AppText variant="caption" muted style={{ marginLeft: 4 }}>{r.frequency} · next {prettyDate(r.nextDate)}</AppText>
                </View>
              </View>
              <AppText variant="bodyBold" color={r.type === 'income' ? colors.accent : colors.danger}>
                {r.type === 'income' ? '+' : '-'}{fmt(r.amount)}
              </AppText>
            </View>
          </Card>
        );
      })}
    </Screen>
  );
}
