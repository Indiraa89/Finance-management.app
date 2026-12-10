import React, { useState } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Calendar } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { Banner, EmptyState } from '../../components/Rows';
import Screen from '../../components/Screen';
import { SAVINGS_SOURCES } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { isValidDateStr, todayStr } from '../../utils/date';
import { parseAmount } from '../../utils/format';

export default function AddSavingsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'AddSavings'>>();
  const { colors, symbol, goals, balance, fmt, toBase, addSavings } = useApp();
  const goal = goals.find((g) => g.id === params.goalId);
  const [amount, setAmount] = useState('');
  const [source, setSource] = useState('Main balance');
  const [date, setDate] = useState(todayStr());
  const [submitted, setSubmitted] = useState(false);

  if (!goal) {
    return (
      <Screen header={<Header title="Add Savings" />}>
        <EmptyState title="Goal not found" text="It may have been deleted." />
      </Screen>
    );
  }

  const val = parseAmount(amount);
  const errors = {
    amount: val === null ? 'Enter an amount greater than 0' : source === 'Main balance' && toBase(val) > balance ? `Not enough balance (${fmt(balance)} available)` : null,
    date: !isValidDateStr(date) ? 'Use format YYYY-MM-DD' : date > todayStr() ? 'Date cannot be in the future' : null,
  };

  const confirm = () => {
    setSubmitted(true);
    if (errors.amount || errors.date || val === null) return;
    addSavings(goal.id, toBase(val), source, date);
    goSuccess(nav, 'Savings added', `${fmt(toBase(val))} was added to "${goal.name}".`);
  };

  return (
    <Screen header={<Header title="Add Savings" />} footer={<Button title="Confirm" variant="accent" onPress={confirm} />}>
      <AppText variant="h3" style={{ marginBottom: 4 }}>{goal.name}</AppText>
      <AppText variant="caption" muted style={{ marginBottom: 20 }}>{fmt(goal.current)} of {fmt(goal.target)} saved</AppText>
      <Input label="Amount" prefix={symbol} value={amount} onChangeText={setAmount} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.amount : null} />
      <AppText variant="label" style={{ marginBottom: 8 }}>Source of funds</AppText>
      <Chips options={SAVINGS_SOURCES} value={source} onChange={setSource} />
      {source === 'Main balance' ? (
        <Banner text="Money from your main balance is recorded as an expense (category “Other”), so your balance and statistics stay consistent." />
      ) : (
        <AppText variant="caption" color={colors.sub} style={{ marginBottom: 16 }}>This amount will not change your main balance.</AppText>
      )}
      <Input label="Date" icon={Calendar} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.date : null} />
    </Screen>
  );
}
