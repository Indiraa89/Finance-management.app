import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleProp, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

interface Props {
  children: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  scroll?: boolean;
  /** true for screens inside the tab navigator (the tab bar already handles the bottom inset) */
  tab?: boolean;
  bg?: string;
  contentStyle?: StyleProp<ViewStyle>;
}

export default function Screen({ children, header, footer, scroll = true, tab, bg, contentStyle }: Props) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const bottomInset = tab ? 0 : insets.bottom;
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: bg ?? colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={{ flex: 1, paddingTop: insets.top }}>
        {header}
        {scroll ? (
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[{ padding: 20, paddingBottom: footer ? 20 : 24 + bottomInset }, contentStyle]}
          >
            {children}
          </ScrollView>
        ) : (
          <View style={[{ flex: 1, padding: 20 }, contentStyle]}>{children}</View>
        )}
        {footer ? <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 + bottomInset }}>{footer}</View> : null}
      </View>
    </KeyboardAvoidingView>
  );
}
