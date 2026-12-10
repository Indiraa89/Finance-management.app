import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Check } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { goMain, RootStackParamList, useNav } from '../../navigation/NavTypes';

export default function SuccessScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'Success'>>();
  const { colors } = useApp();
  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }).start();
  }, [scale]);

  const next = () => {
    if (params.toLogin) nav.reset({ index: 0, routes: [{ name: 'Login' }] });
    else goMain(nav);
  };

  return (
    <Screen
      contentStyle={{ flexGrow: 1, justifyContent: 'center', alignItems: 'center' }}
      footer={<Button title={params.toLogin ? 'Back to Login' : 'Back to Dashboard'} variant="accent" onPress={next} />}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <View style={{ width: 140, height: 140, borderRadius: 70, backgroundColor: colors.tintBg, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
            <Check size={52} color={colors.onAccent} strokeWidth={3.5} />
          </View>
        </View>
      </Animated.View>
      <AppText variant="h1" center style={{ marginTop: 28 }}>{params.title}</AppText>
      <AppText variant="body" muted center style={{ marginTop: 8, paddingHorizontal: 12 }}>{params.message}</AppText>
    </Screen>
  );
}
