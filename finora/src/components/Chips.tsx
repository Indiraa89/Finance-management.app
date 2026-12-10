import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

interface Props<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  scroll?: boolean;
}

export default function Chips<T extends string>({ options, value, onChange, scroll }: Props<T>) {
  const { colors } = useApp();
  const items = options.map((o) => {
    const active = o === value;
    return (
      <Pressable
        key={o}
        onPress={() => onChange(o)}
        style={{
          paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, marginRight: 8, marginBottom: scroll ? 0 : 8,
          backgroundColor: active ? colors.primary : colors.card,
          borderWidth: 1, borderColor: active ? colors.primary : colors.border,
        }}
      >
        <AppText variant="label" color={active ? colors.onPrimary : colors.text}>{o}</AppText>
      </Pressable>
    );
  });
  if (scroll) {
    return (
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {items}
      </ScrollView>
    );
  }
  return <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>{items}</View>;
}
