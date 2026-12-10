import React, { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';
import { Wallet } from 'lucide-react-native';
import AppText from '../../components/AppText';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';

export default function SplashScreen() {
  const nav = useNav();
  const { ready, user } = useApp();
  const scale = useRef(new Animated.Value(0.6)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const load = useRef(new Animated.Value(0)).current;
  const [minDone, setMinDone] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, useNativeDriver: true }),
      Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(load, { toValue: 1, duration: 2000, useNativeDriver: false }),
    ]).start();
    const t = setTimeout(() => setMinDone(true), 2100);
    return () => clearTimeout(t);
  }, [scale, fade, load]);

  useEffect(() => {
    if (ready && minDone) {
      nav.reset({ index: 0, routes: [{ name: user ? 'Main' : 'Welcome' }] });
    }
  }, [ready, minDone, user, nav]);

  const width = load.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={{ flex: 1, backgroundColor: '#2E2A7B', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', top: -80, right: -60, width: 240, height: 240, borderRadius: 120, backgroundColor: 'rgba(255,255,255,0.06)' }} />
      <View style={{ position: 'absolute', bottom: -90, left: -70, width: 260, height: 260, borderRadius: 130, backgroundColor: 'rgba(34,197,94,0.16)' }} />
      <Animated.View style={{ alignItems: 'center', opacity: fade, transform: [{ scale }] }}>
        <View style={{ width: 96, height: 96, borderRadius: 30, backgroundColor: '#22C55E', alignItems: 'center', justifyContent: 'center' }}>
          <Wallet size={48} color="#052E16" />
        </View>
        <AppText variant="h1" color="#FFFFFF" style={{ marginTop: 20, fontSize: 34 }}>Finora</AppText>
        <AppText variant="body" color="rgba(255,255,255,0.7)" style={{ marginTop: 4 }}>Smart personal finance</AppText>
      </Animated.View>
      <View style={{ position: 'absolute', bottom: 80, width: 160, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
        <Animated.View style={{ width, height: 5, backgroundColor: '#22C55E' }} />
      </View>
    </View>
  );
}
