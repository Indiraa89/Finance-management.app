import React from 'react';
import { Pressable, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

interface Props {
  title: string;
  right?: React.ReactNode;
  showBack?: boolean;
  onBack?: () => void;
}

export default function Header({ title, right, showBack = true, onBack }: Props) {
  const { colors } = useApp();
  const nav = useNavigation();
  const back = () => {
    if (onBack) onBack();
    else if (nav.canGoBack()) nav.goBack();
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, height: 60 }}>
      <View style={{ width: 44 }}>
        {showBack ? (
          <Pressable
            onPress={back}
            hitSlop={8}
            style={{
              width: 40, height: 40, borderRadius: 14, backgroundColor: colors.card,
              alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border,
            }}
          >
            <ChevronLeft size={22} color={colors.text} />
          </Pressable>
        ) : null}
      </View>
      <AppText variant="h3" center numberOfLines={1} style={{ flex: 1 }}>{title}</AppText>
      <View style={{ width: 44, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}
