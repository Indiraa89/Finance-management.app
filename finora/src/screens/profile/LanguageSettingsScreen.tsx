import React from 'react';
import Header from '../../components/Header';
import OptionRow from '../../components/OptionRow';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { LANGUAGES } from '../../utils/currencies';
import { useApp } from '../../context/AppContext';

export default function LanguageSettingsScreen() {
  const { settings, updateSettings } = useApp();
  return (
    <Screen header={<Header title="Language" />}>
      {LANGUAGES.map((l) => (
        <OptionRow key={l} label={l} selected={settings.language === l} onPress={() => updateSettings({ language: l })} />
      ))}
      <Banner text="Your choice is saved, but the interface text is English-only in this demo. Translations are not included." />
    </Screen>
  );
}
