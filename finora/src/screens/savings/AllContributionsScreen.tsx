import React from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function AllContributionsScreen() {
  const nav = useNav();
  const { colors, goals, fmt } = useApp();
  const all = goals
    .flatMap((g) => g.history.map((c) => ({ ...c, goal: g.name, goalId: g.id })))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const total = all.reduce((s, c) => s + c.amount, 0);
  return (
    <Screen header={<Header title="All Contributions" />}>
      <Card style={{ alignItems: 'center', marginBottom: 16 }}>
        <AppText variant="caption" muted>Total contributed</AppText>
        <AppText variant="number" color={colors.accent} adjustsFontSizeToFit numberOfLines={1}>{fmt(total)}</AppText>
        <AppText variant="caption" muted>{all.length} contribution{all.length === 1 ? '' : 's'}</AppText>
      </Card>
      {all.length === 0 ? <EmptyState title="No contributions" text="Add money to a goal and it will show up here." /> : null}
      {all.map((c) => (
        <Card key={c.id} onPress={() => nav.navigate('GoalDetails', { id: c.goalId })} style={{ marginBottom: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View>
              <AppText variant="bodyBold">{c.goal}</AppText>
              <AppText variant="caption" muted>{c.source} · {prettyDate(c.date)}</AppText>
            </View>
            <AppText variant="bodyBold" color={colors.accent}>+{fmt(c.amount)}</AppText>
          </View>
        </Card>
      ))}
    </Screen>
  );
}
