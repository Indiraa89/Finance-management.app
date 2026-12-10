import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import Header from '../../components/Header';
import RecurringForm from '../../components/RecurringForm';
import Screen from '../../components/Screen';
import { EmptyState } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';

export default function EditRecurringScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'EditRecurring'>>();
  const { recurring, updateRecurring } = useApp();
  const r = recurring.find((x) => x.id === params.id);
  if (!r) {
    return (
      <Screen header={<Header title="Edit Recurring" />}>
        <EmptyState title="Not found" text="This payment was deleted." />
      </Screen>
    );
  }
  return (
    <Screen header={<Header title="Edit Recurring Payment" />}>
      <RecurringForm
        initial={r}
        submitLabel="Save Changes"
        onSubmit={(next) => {
          updateRecurring({ ...next, id: r.id });
          goSuccess(nav, 'Recurring payment updated', 'Your changes were saved.');
        }}
      />
    </Screen>
  );
}
