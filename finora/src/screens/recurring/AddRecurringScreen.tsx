import React from 'react';
import Header from '../../components/Header';
import RecurringForm from '../../components/RecurringForm';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';

export default function AddRecurringScreen() {
  const nav = useNav();
  const { addRecurring } = useApp();
  return (
    <Screen header={<Header title="Add Recurring Payment" />}>
      <RecurringForm
        submitLabel="Save Recurring Payment"
        onSubmit={(r) => {
          addRecurring(r);
          goSuccess(nav, 'Recurring payment saved', 'It will appear in Upcoming Bills when it is due.');
        }}
      />
    </Screen>
  );
}
