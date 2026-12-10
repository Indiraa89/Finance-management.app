import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Calendar, Target } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { Banner } from '../../components/Rows';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { addDays, isValidDateStr, todayStr } from '../../utils/date';
import { parseAmount } from '../../utils/format';

export default function CreateGoalScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'CreateGoal'>>();
  const { colors, symbol, goals, toBase, toDisplay, addGoal, updateGoal } = useApp();
  const editing = params?.id ? goals.find((g) => g.id === params.id) : undefined;

  const [name, setName] = useState(editing?.name ?? '');
  const [target, setTarget] = useState(editing ? String(toDisplay(editing.target)) : '');
  const [current, setCurrent] = useState('0');
  const [deadline, setDeadline] = useState(editing?.deadline ?? addDays(todayStr(), 180));
  const [submitted, setSubmitted] = useState(false);

  const targetVal = parseAmount(target);
  const currentNum = current.trim() === '' ? 0 : Number(current.replace(',', '.'));
  const errors = {
    name: name.trim().length === 0 ? 'Enter a goal name' : null,
    target: targetVal === null ? 'Enter a target greater than 0' : null,
    current: !Number.isFinite(currentNum) || currentNum < 0 ? 'Enter 0 or a positive number' : targetVal !== null && currentNum > targetVal ? 'Cannot exceed the target' : null,
    deadline: !isValidDateStr(deadline) ? 'Use format YYYY-MM-DD' : deadline <= todayStr() ? 'Deadline must be in the future' : null,
  };

  const save = () => {
    setSubmitted(true);
    if (errors.name || errors.target || (!editing && errors.current) || errors.deadline || targetVal === null) return;
    if (editing) {
      updateGoal(editing.id, { name: name.trim(), target: toBase(targetVal), deadline });
      goSuccess(nav, 'Goal updated', 'Your savings goal was updated.');
    } else {
      addGoal({ name: name.trim(), target: toBase(targetVal), current: toBase(currentNum), deadline });
      goSuccess(nav, 'Goal created', 'Start adding money to reach it!');
    }
  };

  return (
    <Screen header={<Header title={editing ? 'Edit Goal' : 'Create Savings Goal'} />} footer={<Button title={editing ? 'Save Goal' : 'Create Goal'} variant="accent" onPress={save} />}>
      <Input label="Goal Name" icon={Target} value={name} onChangeText={setName} placeholder="e.g. Vacation" autoCapitalize="words" error={submitted ? errors.name : null} />
      <Input label="Target Amount" prefix={symbol} value={target} onChangeText={setTarget} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.target : null} />
      {editing ? (
        <Banner text="The saved amount changes only through “Add Money” on the goal screen." />
      ) : (
        <Input label="Current Amount" prefix={symbol} value={current} onChangeText={setCurrent} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.current : null} />
      )}
      <Input label="Deadline" icon={Calendar} value={deadline} onChangeText={setDeadline} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.deadline : null} />
      <View style={{ flexDirection: 'row', marginTop: -8 }}>
        {[['3 months', 90], ['6 months', 180], ['1 year', 365]].map(([label, days]) => (
          <Pressable key={String(label)} onPress={() => setDeadline(addDays(todayStr(), Number(days)))} style={{ marginRight: 16 }}>
            <AppText variant="label" color={colors.tint}>{label}</AppText>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}
