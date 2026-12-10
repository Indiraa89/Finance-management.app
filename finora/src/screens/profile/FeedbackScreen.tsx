import React, { useState } from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { Banner, SectionTitle } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { timeAgo } from '../../utils/date';

const RATINGS = ['1', '2', '3', '4', '5'] as const;

export default function FeedbackScreen() {
  const { feedback, addFeedback, colors } = useApp();
  const [rating, setRating] = useState<(typeof RATINGS)[number]>('5');
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const send = () => {
    if (text.trim().length < 5) {
      setError('Please write at least 5 characters');
      return;
    }
    addFeedback(Number(rating), text.trim());
    setText('');
    setError(null);
    setSent(true);
  };
  return (
    <Screen header={<Header title="Feedback" />}>
      <Banner text="Demo mode: feedback is saved on this device only and is not sent anywhere." />
      <AppText variant="label" style={{ marginBottom: 8 }}>Your rating (1–5)</AppText>
      <Chips options={RATINGS} value={rating} onChange={(r) => { setRating(r); setSent(false); }} />
      <Input label="Your message" value={text} onChangeText={(t) => { setText(t); setSent(false); setError(null); }} multiline autoCapitalize="sentences" placeholder="What can we improve?" error={error} />
      {sent ? <Banner tone="success" text="Saved on this device. Thank you!" /> : null}
      <Button title="Save Feedback" variant="accent" onPress={send} />
      {feedback.length > 0 ? <SectionTitle title="Your previous feedback" /> : null}
      {feedback.map((f) => (
        <Card key={f.id} style={{ marginBottom: 10 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <AppText variant="bodyBold" color={colors.warn}>{'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}</AppText>
            <AppText variant="caption" muted>{timeAgo(f.createdAt)}</AppText>
          </View>
          <AppText variant="body" muted style={{ marginTop: 4 }}>{f.text}</AppText>
        </Card>
      ))}
    </Screen>
  );
}
