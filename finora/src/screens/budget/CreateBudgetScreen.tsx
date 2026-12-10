import React, { useState } from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Tag } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { EXPENSE_NAMES, PERIODS } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { Period } from '../../types/AppTypes';
import { parseAmount } from '../../utils/format';

export default function CreateBudgetScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'CreateBudget'>>();
  const { colors, symbol, budgets, toBase, toDisplay, addBudget, updateBudget } = useApp();
  const editing = params?.id ? budgets.find((b) => b.id === params.id) : undefined;

  const [name, setName] = useState(editing?.name ?? params?.category ?? '');
  const [limit, setLimit] = useState(editing ? String(toDisplay(editing.limit)) : '');
  const [period, setPeriod] = useState<Period>(editing?.period ?? 'Monthly');
  const [category, setCategory] = useState(editing?.category ?? params?.category ?? 'Food');
  const [submitted, setSubmitted] = useState(false);

  const limitVal = parseAmount(limit);
  const duplicate = budgets.some((b) => b.category === category && b.period === period && b.id !== editing?.id);
  const errors = {
    name: name.trim().length === 0 ? 'Enter a budget name' : null,
    limit: limitVal === null ? 'Enter a limit greater than 0' : null,
    dup: duplicate ? `A ${period.toLowerCase()} budget for ${category} already exists` : null,
  };

  const save = () => {
    setSubmitted(true);
    if (errors.name || errors.limit || errors.dup || limitVal === null) return;
    const payload = { name: name.trim(), limit: toBase(limitVal), period, category };
    if (editing) {
      updateBudget({ ...payload, id: editing.id });
      goSuccess(nav, 'Budget updated', 'Your budget changes were saved.');
    } else {
      addBudget(payload);
      goSuccess(nav, 'Budget created', 'We will warn you when you get close to the limit.');
    }
  };

  return (
    <Screen header={<Header title={editing ? 'Edit Budget' : 'Create Budget'} />} footer={<Button title="Save Budget" variant="accent" onPress={save} />}>
      <Input label="Budget Name" icon={Tag} value={name} onChangeText={setName} placeholder="e.g. Food & Dining" autoCapitalize="words" error={submitted ? errors.name : null} />
      <Input label="Spending Limit" prefix={symbol} value={limit} onChangeText={setLimit} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.limit : null} />
      <AppText variant="label" style={{ marginBottom: 8 }}>Period</AppText>
      <Chips options={PERIODS} value={period} onChange={setPeriod} />
      <AppText variant="label" style={{ marginBottom: 8, marginTop: 8 }}>Category</AppText>
      <Chips options={EXPENSE_NAMES} value={category} onChange={setCategory} />
      {submitted && errors.dup ? <AppText variant="caption" color={colors.danger}>{errors.dup}</AppText> : null}
    </Screen>
  );
}
