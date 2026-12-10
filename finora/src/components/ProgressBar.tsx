import React, { useEffect, useRef } from 'react';
import { Animated, View } from 'react-native';
import { useApp } from '../context/AppContext';

interface Props {
  progress: number; // 0..1
  color?: string;
  height?: number;
}

export default function ProgressBar({ progress, color, height = 10 }: Props) {
  const { colors } = useApp();
  const anim = useRef(new Animated.Value(0)).current;
  const p = Math.max(0, Math.min(1, progress));
  useEffect(() => {
    Animated.timing(anim, { toValue: p, duration: 650, useNativeDriver: false }).start();
  }, [p, anim]);
  const width = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: colors.track, overflow: 'hidden' }}>
      <Animated.View style={{ width, height, borderRadius: height / 2, backgroundColor: color ?? colors.accent }} />
    </View>
  );
}
