import React from 'react';
import { View } from 'react-native';
import { Trophy } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EmptyState } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { prettyDate } from '../../utils/date';

export default function CompletedGoalsScreen() {
  const nav = useNav();
  const { colors, goals, fmt } = useApp();
  const done = goals.filter((g) => g.current >= g.target);
  return (
    <Screen header={<Header title="Completed Goals" />}>
      {done.length === 0 ? <EmptyState title="No completed goals yet" text="Keep adding money — finished goals appear here." /> : null}
      {done.map((g) => (
        <Card key={g.id} onPress={() => nav.navigate('GoalDetails', { id: g.id })} style={{ marginBottom: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: colors.accent + '33', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Trophy size={23} color={colors.accent} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="bodyBold">{g.name}</AppText>
              <AppText variant="caption" muted>Target {fmt(g.target)} · deadline {prettyDate(g.deadline)}</AppText>
            </View>
            <AppText variant="label" color={colors.accent}>Done</AppText>
          </View>
        </Card>
      ))}
    </Screen>
  );
}
