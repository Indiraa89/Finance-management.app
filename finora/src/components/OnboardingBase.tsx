import React from 'react';
import { Pressable, View } from 'react-native';
import AppText from './AppText';
import Button from './Button';
import Illustration from './Illustration';
import Screen from './Screen';
import { useApp } from '../context/AppContext';
import { useNav } from '../navigation/NavTypes';

const STEPS = [
  { title: 'Manage your personal finances', text: 'See your balance, income and spending at a glance, updated in real time.', cta: 'Next' },
  { title: 'Control your expenses', text: 'Categorise every purchase and set budgets that warn you before you overspend.', cta: 'Next' },
  { title: 'Reach your savings goals', text: 'Create goals, add money step by step and watch your progress grow.', cta: 'Get Started' },
] as const;

export default function OnboardingBase({ step }: { step: 0 | 1 | 2 }) {
  const nav = useNav();
  const { colors } = useApp();
  const s = STEPS[step];
  const next = () => {
    if (step === 0) nav.navigate('Onboarding2');
    else if (step === 1) nav.navigate('Onboarding3');
    else nav.navigate('Register');
  };
  return (
    <Screen contentStyle={{ flexGrow: 1, justifyContent: 'space-between' }}>
      <View style={{ alignItems: 'flex-end', height: 30 }}>
        {step < 2 ? (
          <Pressable onPress={() => nav.navigate('Register')} hitSlop={10}>
            <AppText variant="label" color={colors.tint}>Skip</AppText>
          </Pressable>
        ) : null}
      </View>
      <View style={{ alignItems: 'center' }}>
        <Illustration variant={step} />
      </View>
      <View>
        <AppText variant="h1" center style={{ fontSize: 26 }}>{s.title}</AppText>
        <AppText variant="body" muted center style={{ marginTop: 10 }}>{s.text}</AppText>
        <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 24 }}>
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={{
                height: 8, width: i === step ? 26 : 8, borderRadius: 4, marginHorizontal: 4,
                backgroundColor: i === step ? colors.accent : colors.track,
              }}
            />
          ))}
        </View>
        <Button title={s.cta} variant={step === 2 ? 'accent' : 'primary'} onPress={next} />
      </View>
    </Screen>
  );
}
