import React from 'react';
import { Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { useApp } from '../context/AppContext';

interface Props {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
}

export default function Card({ children, style, onPress }: Props) {
  const { colors } = useApp();
  const base: ViewStyle = {
    backgroundColor: colors.card, borderRadius: 20, padding: 16,
    shadowColor: colors.shadow, shadowOpacity: 0.08, shadowRadius: 14, shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  };
  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [base, { opacity: pressed ? 0.9 : 1 }, style]}>
        {children}
      </Pressable>
    );
  }
  return <View style={[base, style]}>{children}</View>;
}
