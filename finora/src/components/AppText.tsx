import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { useApp } from '../context/AppContext';

type Variant = 'h1' | 'h2' | 'h3' | 'body' | 'bodyBold' | 'caption' | 'label' | 'number';

const STYLES: Record<Variant, TextStyle> = {
  h1: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '700' },
  h3: { fontSize: 17, fontWeight: '700' },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 22 },
  bodyBold: { fontSize: 15, fontWeight: '600' },
  caption: { fontSize: 12.5, fontWeight: '400' },
  label: { fontSize: 13, fontWeight: '600' },
  number: { fontSize: 34, fontWeight: '800', letterSpacing: -1 },
};

interface Props extends TextProps {
  variant?: Variant;
  color?: string;
  muted?: boolean;
  center?: boolean;
}

export default function AppText({ variant = 'body', color, muted, center, style, ...rest }: Props) {
  const { colors } = useApp();
  return (
    <Text
      {...rest}
      style={[STYLES[variant], { color: color ?? (muted ? colors.sub : colors.text) }, center && { textAlign: 'center' }, style]}
    />
  );
}
