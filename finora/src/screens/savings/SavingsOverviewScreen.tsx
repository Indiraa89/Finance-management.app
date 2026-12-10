import React from 'react';
import { View } from 'react-native';
import { Plus } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import { EmptyState, SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function SavingsOverviewScreen() {
  const nav = useNav();
  const { colors, goals, totalSaved, fmt } = useApp();
  const target = goals.reduce((s, g) => s + g.target, 0);
  const ratio = target > 0 ? totalSaved / target : 0;

  return (
    <Screen
      header={<Header title="Savings" />}
      footer={<Button title="New Savings Goal" variant="accent" icon={<Plus size={20} color={colors.onAccent} />} onPress={() => nav.navigate('CreateGoal')} />}
    >
      <View style={{ backgroundColor: colors.primary, borderRadius: 24, padding: 20 }}>
        <AppText variant="label" color="rgba(255,255,255,0.75)">Total savings</AppText>
        <AppText variant="number" color="#fff" style={{ marginVertical: 4 }} numberOfLines={1} adjustsFontSizeToFit>{fmt(totalSaved)}</AppText>
        <View style={{ marginVertical: 12 }}>
          <ProgressBar progress={ratio} color="#4ADE80" height={12} />
        </View>
        <AppText variant="caption" color="rgba(255,255,255,0.8)">{Math.round(ratio * 100)}% of {fmt(target)} across {goals.length} goal{goals.length === 1 ? '' : 's'}</AppText>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        <Button title="Completed" variant="outline" onPress={() => nav.navigate('CompletedGoals')} style={{ flex: 1, height: 44 }} />
        <Button title="History" variant="outline" onPress={() => nav.navigate('AllContributions')} style={{ flex: 1, height: 44 }} />
        <Button title="Badges" variant="outline" onPress={() => nav.navigate('Achievements')} style={{ flex: 1, height: 44 }} />
      </View>

      <SectionTitle title="Your goals" />
      {goals.length === 0 ? (
        <EmptyState title="No goals yet" text="Create your first savings goal below." />
      ) : (
        goals.map((g) => {
          const r = g.target > 0 ? g.current / g.target : 0;
          return (
            <Card key={g.id} onPress={() => nav.navigate('GoalDetails', { id: g.id })} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
                <AppText variant="bodyBold">{g.name}</AppText>
                <AppText variant="label" color={colors.accent}>{Math.round(r * 100)}%</AppText>
              </View>
              <ProgressBar progress={r} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                <AppText variant="caption" muted>{fmt(g.current)} of {fmt(g.target)}</AppText>
                <AppText variant="caption" muted>by {prettyDate(g.deadline)}</AppText>
              </View>
            </Card>
          );
        })
      )}
    </Screen>
  );
}
