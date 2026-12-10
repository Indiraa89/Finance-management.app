import React, { useState } from 'react';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { CURRENCIES } from '../../utils/currencies';
import { CurrencyCode } from '../../types/AppTypes';
import { formatNumber, parseAmount } from '../../utils/format';

const CODES = Object.keys(CURRENCIES) as CurrencyCode[];

export default function CurrencyConverterScreen() {
  const [amount, setAmount] = useState('100');
  const [from, setFrom] = useState<CurrencyCode>('USD');
  const [to, setTo] = useState<CurrencyCode>('KZT');
  const v = parseAmount(amount);
  const res = v === null ? 0 : (v / CURRENCIES[from].rate) * CURRENCIES[to].rate;
  const one = (CURRENCIES[to].rate / CURRENCIES[from].rate);
  return (
    <Screen header={<Header title="Currency Converter" />}>
      <Input label="Amount" prefix={CURRENCIES[from].symbol} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" error={v === null ? 'Enter a number greater than 0' : null} />
      <AppText variant="label" style={{ marginBottom: 8 }}>From</AppText>
      <Chips options={CODES} value={from} onChange={setFrom} />
      <AppText variant="label" style={{ marginBottom: 8 }}>To</AppText>
      <Chips options={CODES} value={to} onChange={setTo} />
      <Button title="Swap currencies" variant="outline" onPress={() => { setFrom(to); setTo(from); }} style={{ height: 44, marginBottom: 16 }} />
      <Card style={{ alignItems: 'center' }}>
        <AppText variant="caption" muted>{v === null ? '' : `${formatNumber(v, CURRENCIES[from].decimals)} ${from} =`}</AppText>
        <AppText variant="number" adjustsFontSizeToFit numberOfLines={1}>{CURRENCIES[to].symbol}{formatNumber(res, CURRENCIES[to].decimals)}</AppText>
        <AppText variant="caption" muted>1 {from} = {formatNumber(one, one < 10 ? 4 : 2)} {to}</AppText>
      </Card>
      <Banner text="Rates are fixed demo values (USD 1, EUR 0.92, KZT 480), not live exchange rates." />
    </Screen>
  );
}
