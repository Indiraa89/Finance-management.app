import React from 'react';
import { Image, View } from 'react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

export default function Avatar({ size = 72 }: { size?: number }) {
  const { user, colors } = useApp();
  const initials = (user?.name ?? '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('');
  if (user?.photo) {
    return <Image source={{ uri: user.photo }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  }
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
      <AppText color={colors.onAccent} style={{ fontSize: size * 0.36, fontWeight: '800' }}>{initials}</AppText>
    </View>
  );
}
