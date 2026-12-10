import React from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Illustration from '../../components/Illustration';
import Screen from '../../components/Screen';
import { useNav } from '../../navigation/NavTypes';

export default function WelcomeScreen() {
  const nav = useNav();
  return (
    <Screen contentStyle={{ flexGrow: 1, justifyContent: 'space-between', paddingTop: 30 }}>
      <View style={{ alignItems: 'center' }}>
        <Illustration variant={3} />
      </View>
      <View>
        <AppText variant="h1" center>Welcome to Finora</AppText>
        <AppText variant="body" muted center style={{ marginTop: 10, marginBottom: 28 }}>
          Track income and expenses, set budgets and reach your savings goals — all in one clean place.
        </AppText>
        <Button title="Get Started" variant="accent" onPress={() => nav.navigate('Onboarding1')} style={{ marginBottom: 12 }} />
        <Button title="Log In" variant="outline" onPress={() => nav.navigate('Login')} />
      </View>
    </Screen>
  );
}
