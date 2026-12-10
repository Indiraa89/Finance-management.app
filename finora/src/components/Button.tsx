import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'accent' | 'outline' | 'danger' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export default function Button({ title, onPress, variant = 'primary', loading, disabled, icon, style }: Props) {
  const { colors } = useApp();
  const map = {
    primary: { bg: colors.primary, fg: colors.onPrimary, border: colors.primary },
    accent: { bg: colors.accent, fg: colors.onAccent, border: colors.accent },
    outline: { bg: 'transparent', fg: colors.tint, border: colors.tint },
    danger: { bg: 'transparent', fg: colors.danger, border: colors.danger },
    ghost: { bg: 'transparent', fg: colors.tint, border: 'transparent' },
  }[variant];
  const off = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={off}
      style={({ pressed }) => [
        {
          height: 54, borderRadius: 16, alignItems: 'center', justifyContent: 'center', flexDirection: 'row',
          backgroundColor: map.bg, borderWidth: 1.5, borderColor: map.border,
          opacity: off ? 0.55 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={map.fg} />
      ) : (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          {icon}
          <AppText variant="bodyBold" color={map.fg} style={{ fontSize: 16 }}>{title}</AppText>
        </View>
      )}
    </Pressable>
  );
}
