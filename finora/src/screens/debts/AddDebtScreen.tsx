import React, { useState } from 'react';
import { Calendar, FileText, User } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';
import { addDays, isValidDateStr, todayStr } from '../../utils/date';
import { parseAmount } from '../../utils/format';

const KINDS = ['I owe', 'Owed to me'] as const;

export default function AddDebtScreen() {
  const nav = useNav();
  const { symbol, toBase, addDebt } = useApp();
  const [person, setPerson] = useState('');
  const [kind, setKind] = useState<(typeof KINDS)[number]>('I owe');
  const [total, setTotal] = useState('');
  const [due, setDue] = useState(addDays(todayStr(), 30));
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const val = parseAmount(total);
  const errors = {
    person: person.trim().length === 0 ? 'Enter a name' : null,
    total: val === null ? 'Enter an amount greater than 0' : null,
    due: !isValidDateStr(due) ? 'Use format YYYY-MM-DD' : null,
  };
  const save = () => {
    setSubmitted(true);
    if (errors.person || errors.total || errors.due || val === null) return;
    addDebt({ person: person.trim(), kind: kind === 'I owe' ? 'owe' : 'owed', total: toBase(val), dueDate: due, note: note.trim() });
    goSuccess(nav, 'Debt saved', 'You can now record payments on it.');
  };
  return (
    <Screen header={<Header title="Add Debt" />} footer={<Button title="Save Debt" variant="accent" onPress={save} />}>
      <AppText variant="label" style={{ marginBottom: 8 }}>Type</AppText>
      <Chips options={KINDS} value={kind} onChange={setKind} />
      <AppText variant="caption"> </AppText>
      <Input label="Person or lender" icon={User} value={person} onChangeText={setPerson} autoCapitalize="words" error={submitted ? errors.person : null} />
      <Input label="Total amount" prefix={symbol} value={total} onChangeText={setTotal} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.total : null} />
      <Input label="Due date" icon={Calendar} value={due} onChangeText={setDue} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.due : null} />
      <Input label="Note (optional)" icon={FileText} value={note} onChangeText={setNote} multiline autoCapitalize="sentences" />
    </Screen>
  );
}
