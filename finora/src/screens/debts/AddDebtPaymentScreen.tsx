import React, { useState } from 'react';
import { Calendar } from 'lucide-react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { Banner, EmptyState } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { isValidDateStr, todayStr } from '../../utils/date';
import { parseAmount } from '../../utils/format';

export default function AddDebtPaymentScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'AddDebtPayment'>>();
  const { debts, symbol, fmt, toBase, toDisplay, addDebtPayment } = useApp();
  const d = debts.find((x) => x.id === params.id);
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayStr());
  const [submitted, setSubmitted] = useState(false);
  if (!d) {
    return (
      <Screen header={<Header title="Debt Payment" />}>
        <EmptyState title="Not found" text="This debt was deleted." />
      </Screen>
    );
  }
  const remaining = Math.max(0, d.total - d.paid);
  const val = parseAmount(amount);
  const errors = {
    amount: val === null ? 'Enter an amount greater than 0' : toBase(val) > remaining + 0.005 ? `Cannot exceed the remaining ${fmt(remaining)}` : null,
    date: !isValidDateStr(date) ? 'Use format YYYY-MM-DD' : date > todayStr() ? 'Date cannot be in the future' : null,
  };
  const save = () => {
    setSubmitted(true);
    if (errors.amount || errors.date || val === null) return;
    addDebtPayment(d.id, toBase(val), date);
    goSuccess(nav, 'Payment recorded', `${fmt(toBase(val))} ${d.kind === 'owe' ? 'paid to' : 'received from'} ${d.person}.`);
  };
  return (
    <Screen header={<Header title={d.kind === 'owe' ? 'Add Payment' : 'Record Received'} />} footer={<Button title="Confirm" variant="accent" onPress={save} />}>
      <AppText variant="h3">{d.person}</AppText>
      <AppText variant="caption" muted style={{ marginBottom: 16 }}>Remaining: {fmt(remaining)}</AppText>
      <Input label="Amount" prefix={symbol} value={amount} onChangeText={setAmount} placeholder={String(toDisplay(remaining))} keyboardType="decimal-pad" error={submitted ? errors.amount : null} />
      <Input label="Date" icon={Calendar} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.date : null} />
      <Banner text={d.kind === 'owe' ? 'The payment is also recorded as an expense (category “Other”), so your balance stays consistent.' : 'The amount is also recorded as income (category “Other”), so your balance stays consistent.'} />
    </Screen>
  );
}
