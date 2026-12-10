import React from 'react';
import { View } from 'react-native';
import { Banknote, CreditCard, Landmark, Smartphone } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { PAYMENT_METHODS } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { sumByMethod } from '../../utils/reports';

const ICONS: Record<string, typeof CreditCard> = { Card: CreditCard, Cash: Banknote, 'Bank Transfer': Landmark, 'Mobile Pay': Smartphone };

export default function PaymentMethodsScreen() {
  const nav = useNav();
  const { colors, transactions, fmt } = useApp();
  const data = sumByMethod(transactions);
  return (
    <Screen header={<Header title="Payment Methods" />}>
      <AppText variant="body" muted style={{ marginBottom: 16 }}>Income and spending grouped by how you paid.</AppText>
      {PAYMENT_METHODS.map((m) => {
        const d = data.find((x) => x.name === m) ?? { income: 0, expense: 0, net: 0 };
        const Icon = ICONS[m] ?? CreditCard;
        return (
          <Card key={m} onPress={() => nav.navigate('MethodDetails', { method: m })} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: colors.tintBg, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Icon size={22} color={colors.tint} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="bodyBold">{m}</AppText>
                <AppText variant="caption" muted>In {fmt(d.income)} · Out {fmt(d.expense)}</AppText>
              </View>
              <AppText variant="bodyBold" color={d.net >= 0 ? colors.accent : colors.danger}>{fmt(d.net, true)}</AppText>
            </View>
          </Card>
        );
      })}
      <Button title="Compare methods" variant="outline" onPress={() => nav.navigate('MethodComparison')} style={{ marginTop: 6 }} />
    </Screen>
  );
}
