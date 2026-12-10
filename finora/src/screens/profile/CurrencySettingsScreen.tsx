import React from 'react';
import Header from '../../components/Header';
import OptionRow from '../../components/OptionRow';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { CURRENCIES } from '../../utils/currencies';
import { useApp } from '../../context/AppContext';
import { CurrencyCode } from '../../types/AppTypes';

export default function CurrencySettingsScreen() {
  const { settings, updateSettings, fmt } = useApp();
  return (
    <Screen header={<Header title="Currency" />}>
      {(Object.keys(CURRENCIES) as CurrencyCode[]).map((c) => (
        <OptionRow
          key={c}
          label={`${CURRENCIES[c].symbol}  ${c} · ${CURRENCIES[c].name}`}
          sub={`1 USD = ${CURRENCIES[c].rate} ${c}`}
          selected={settings.currency === c}
          onPress={() => updateSettings({ currency: c })}
        />
      ))}
      <Banner text={`Preview: your balance would be shown in the selected currency. Amounts are stored in USD and converted with fixed demo rates. Current format example: ${fmt(1234.5)}`} />
    </Screen>
  );
}
