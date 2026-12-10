import React from 'react';
import { Alert, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Pencil, Plus, Trash2 } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { DonutChart } from '../../components/Charts';
import Header from '../../components/Header';
import { EmptyState, SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { daysBetween, prettyDate, todayStr } from '../../utils/date';

export default function GoalDetailsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'GoalDetails'>>();
  const { colors, goals, fmt, deleteGoal } = useApp();
  const g = goals.find((x) => x.id === params.id);

  if (!g) {
    return (
      <Screen header={<Header title="Goal" />}>
        <EmptyState title="Goal not found" text="It may have been deleted." />
      </Screen>
    );
  }

  const remaining = Math.max(0, g.target - g.current);
  const ratio = g.target > 0 ? Math.min(1, g.current / g.target) : 0;
  const daysLeft = daysBetween(todayStr(), g.deadline);
  const monthsLeft = Math.max(1, Math.ceil(daysLeft / 30));
  const done = g.current >= g.target;

  const confirmDelete = () =>
    Alert.alert('Delete goal?', `"${g.name}" and its history will be removed.`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteGoal(g.id); goSuccess(nav, 'Goal deleted', 'The savings goal was removed.'); } },
    ]);

  const Row = ({ label, value }: { label: string; value: string }) => (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 11 }}>
      <AppText variant="body" muted>{label}</AppText>
      <AppText variant="bodyBold">{value}</AppText>
    </View>
  );

  return (
    <Screen
      header={<Header title="Goal Details" />}
      footer={
        <View>
          <Button title="Add Money" variant="accent" icon={<Plus size={20} color={colors.onAccent} />} onPress={() => nav.navigate('AddSavings', { goalId: g.id })} style={{ marginBottom: 10 }} />
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Button title="Edit Goal" variant="outline" icon={<Pencil size={17} color={colors.tint} />} onPress={() => nav.navigate('CreateGoal', { id: g.id })} style={{ flex: 1, height: 48 }} />
            <Button title="Delete" variant="danger" icon={<Trash2 size={17} color={colors.danger} />} onPress={confirmDelete} style={{ flex: 1, height: 48 }} />
          </View>
        </View>
      }
    >
      <Card style={{ alignItems: 'center' }}>
        <AppText variant="h3" style={{ marginBottom: 14 }}>{g.name}</AppText>
        <DonutChart size={176} stroke={20} segments={[{ value: ratio, color: colors.accent }, { value: 1 - ratio, color: 'transparent' }]}>
          <AppText variant="h1">{Math.round(ratio * 100)}%</AppText>
          <AppText variant="caption" muted>{done ? 'Completed 🎉' : 'saved'}</AppText>
        </DonutChart>
      </Card>

      <Card style={{ marginTop: 16, paddingVertical: 6 }}>
        <Row label="Saved" value={fmt(g.current)} />
        <Row label="Target" value={fmt(g.target)} />
        <Row label="Remaining" value={fmt(remaining)} />
        <Row label="Completion date" value={prettyDate(g.deadline)} />
        <Row label="Time left" value={daysLeft >= 0 ? `${daysLeft} days` : 'Deadline passed'} />
        {!done && daysLeft > 0 ? <Row label="Suggested / month" value={fmt(remaining / monthsLeft)} /> : null}
      </Card>

      <SectionTitle title="Contributions" />
      {g.history.length === 0 ? (
        <EmptyState title="No contributions yet" text="Tap “Add Money” to make the first one." />
      ) : (
        g.history.map((c) => (
          <View key={c.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <View>
              <AppText variant="bodyBold">{c.source}</AppText>
              <AppText variant="caption" muted>{prettyDate(c.date)}</AppText>
            </View>
            <AppText variant="bodyBold" color={colors.accent}>+{fmt(c.amount)}</AppText>
          </View>
        ))
      )}
    </Screen>
  );
}
