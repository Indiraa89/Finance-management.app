import React from 'react';
import { LucideIcon } from 'lucide-react-native';
import AppText from './AppText';
import Card from './Card';
import Header from './Header';
import { MenuRow } from './Rows';
import Screen from './Screen';
import { RootStackParamList, useNav } from '../navigation/NavTypes';

export interface HubItem {
  icon: LucideIcon;
  label: string;
  route: keyof RootStackParamList;
  value?: string;
}

export default function Hub({ title, intro, groups }: { title: string; intro?: string; groups: { title?: string; items: HubItem[] }[] }) {
  const nav = useNav();
  return (
    <Screen header={<Header title={title} />}>
      {intro ? <AppText variant="body" muted style={{ marginBottom: 16 }}>{intro}</AppText> : null}
      {groups.map((g, gi) => (
        <React.Fragment key={gi}>
          {g.title ? <AppText variant="h3" style={{ marginTop: gi === 0 ? 0 : 20, marginBottom: 8 }}>{g.title}</AppText> : null}
          <Card style={{ paddingVertical: 2 }}>
            {g.items.map((it, i) => (
              <MenuRow key={it.label} icon={it.icon} label={it.label} value={it.value} last={i === g.items.length - 1} onPress={() => nav.navigate(it.route as never)} />
            ))}
          </Card>
        </React.Fragment>
      ))}
    </Screen>
  );
}
