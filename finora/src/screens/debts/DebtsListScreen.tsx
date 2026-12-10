import React from 'react';
import { Pressable, View } from 'react-native';
import { Plus } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { EmptyState, SectionTitle } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function DebtsListScreen() {
  const nav = useNav();
  const { colors, debts, fmt } = useApp();
  const owe = debts.filter((d) => d.kind === 'owe').reduce((s, d) => s + d.total - d.paid, 0);
  const owed = debts.filter((d) => d.kind === 'owed').reduce((s, d) => s + d.total - d.paid, 0);
  return (
    <Screen
      header={
        <Header
          title="Debts"
          right={
            <Pressable onPress={() => nav.navigate('AddDebt')} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={22} color={colors.onAccent} />
            </Pressable>
          }
        />
      }
    >
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <Card style={{ flex: 1 }}>
          <AppText variant="caption" muted>I owe</AppText>
          <AppText variant="h3" color={colors.danger} numberOfLines={1} adjustsFontSizeToFit>{fmt(owe)}</AppText>
        </Card>
        <Card style={{ flex: 1 }}>
          <AppText variant="caption" muted>Owed to me</AppText>
          <AppText variant="h3" color={colors.accent} numberOfLines={1} adjustsFontSizeToFit>{fmt(owed)}</AppText>
        </Card>
      </View>
      <Button title="Net worth" variant="outline" onPress={() => nav.navigate('NetWorth')} style={{ marginTop: 14, height: 46 }} />
      <SectionTitle title="All debts" />
      {debts.length === 0 ? <EmptyState title="No debts" text="Tap + to track money you owe or are owed." /> : null}
      {debts.map((d) => {
        const settled = d.paid >= d.total;
        return (
          <Card key={d.id} onPress={() => nav.navigate('DebtDetails', { id: d.id })} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              <View>
                <AppText variant="bodyBold">{d.person}</AppText>
                <AppText variant="caption" muted>{d.kind === 'owe' ? 'I owe' : 'Owes me'} · due {prettyDate(d.dueDate)}</AppText>
              </View>
              <AppText variant="label" color={settled ? colors.accent : colors.tint}>{settled ? 'Settled' : fmt(d.total - d.paid)}</AppText>
            </View>
            <ProgressBar progress={d.total > 0 ? d.paid / d.total : 0} color={d.kind === 'owe' ? colors.tint : colors.accent} />
            <AppText variant="caption" muted style={{ marginTop: 6 }}>{fmt(d.paid)} of {fmt(d.total)}</AppText>
          </Card>
        );
      })}
    </Screen>
  );
}
