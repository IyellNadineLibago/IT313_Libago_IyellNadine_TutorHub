import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings } from '@/hooks/useBookings';
import { useBookSession } from '@/hooks/useBookSession';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import {
  cancelSessionReminder,
  getCurrentPosition,
  scheduleSessionReminder,
} from '@/services/device';
import { useProfileStore } from '@/store/useProfileStore';
import { distanceM } from '@/utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { sessions } = useSessions();
  const { bookings } = useBookings();
  const { cancelMutation, checkInMutation } = useBookSession();
  const reminderId = useProfileStore((s) => s.reminderIds[sessionId]);
  const setReminderId = useProfileStore((s) => s.setReminderId);

  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const session = sessions.find((item) => item.id === sessionId);
  const booking = bookings.find((b) => b.session_id === sessionId);

  useLayoutEffect(() => {
    if (session) navigation.setOptions({ title: session.subject });
  }, [navigation, session]);

  if (!session) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFound}>Session not found.</Text>
      </View>
    );
  }

  const handleCheckIn = async () => {
    if (!booking) return;
    setStatusMessage(null);
    const loc = await getCurrentPosition();
    if (loc.status !== 'granted' || loc.lat === undefined || loc.lng === undefined) {
      setStatusMessage('Location permission is required to check in.');
      return;
    }
    const dist = distanceM(loc.lat, loc.lng, session.lat, session.lng);
    if (dist > 200) {
      setStatusMessage(`You are ${dist} m away. Move within 200 m to check in.`);
      return;
    }
    try {
      await checkInMutation.mutateAsync(booking.id);
      setStatusMessage(`Checked in! (${dist} m from room)`);
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Check-in failed.');
    }
  };

  const handleReminder = async () => {
    setStatusMessage(null);
    if (reminderId) {
      await cancelSessionReminder(reminderId);
      setReminderId(sessionId, null);
      setStatusMessage('Reminder canceled.');
      return;
    }
    const res = await scheduleSessionReminder(session.subject, session.room);
    if (res.status !== 'granted' || !res.id) {
      setStatusMessage('Notification permission is required for reminders.');
      return;
    }
    setReminderId(sessionId, res.id);
    setStatusMessage('Reminder set (arrives in ~5 seconds for testing).');
  };

  const handleCancel = () => {
    if (!booking) return;
    Alert.alert('Cancel booking?', `Remove your booking for ${session.subject}?`, [
      { text: 'Keep', style: 'cancel' },
      {
        text: 'Cancel booking',
        style: 'destructive',
        onPress: () => cancelMutation.mutate(booking.id),
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.bannerLetter}>{session.subject.charAt(0).toUpperCase()}</Text>
      </View>

      <Text style={styles.subject}>{session.subject}</Text>
      <Text style={styles.subtitle}>
        {session.category} · {session.seats} seats
      </Text>
      <Text style={styles.description}>{session.description}</Text>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Tutor</Text>
        <Text style={styles.value}>{session.tutor}</Text>
        <Text style={styles.label}>When</Text>
        <Text style={styles.value}>
          {session.day}, {session.start_time} – {session.end_time}
        </Text>
        <Text style={styles.label}>Where</Text>
        <Text style={styles.value}>{session.room}</Text>
      </View>

      {booking ? (
        <View style={styles.actions}>
          <Text style={styles.bookedText}>
            {booking.checked_in ? 'Checked in ✓' : 'You booked this session.'}
          </Text>
          <View style={styles.row}>
            <View style={styles.flex}>
              <PrimaryButton
                label={booking.checked_in ? 'Checked in' : 'Check in'}
                onPress={handleCheckIn}
                disabled={booking.checked_in}
                loading={checkInMutation.isPending}
              />
            </View>
            <View style={styles.flex}>
              <PrimaryButton
                label={reminderId ? 'Cancel reminder' : 'Remind me'}
                variant="outline"
                onPress={handleReminder}
              />
            </View>
          </View>
          {statusMessage ? (
            <View style={styles.messageBox}>
              <Text style={styles.messageText}>{statusMessage}</Text>
            </View>
          ) : null}
          <PrimaryButton
            label="Cancel booking"
            variant="danger"
            onPress={handleCancel}
            loading={cancelMutation.isPending}
          />
        </View>
      ) : (
        <View style={styles.actions}>
          <PrimaryButton
            label="Book this session"
            onPress={() => navigation.navigate('BookSession', { sessionId: session.id })}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#F3F4F6', flexGrow: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  notFound: { fontSize: 16, color: '#6B7280' },
  banner: {
    height: 110,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  bannerLetter: { color: '#FFFFFF', fontSize: 48, fontWeight: '700' },
  subject: { fontSize: 24, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  description: { fontSize: 15, color: '#374151', marginTop: 12, lineHeight: 22 },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  label: { fontSize: 12, color: '#6B7280', marginTop: 8 },
  value: { fontSize: 15, fontWeight: '600', color: '#111827', marginTop: 2 },
  actions: { marginTop: 20, gap: 12 },
  bookedText: { textAlign: 'center', color: '#16A34A', fontWeight: '700', fontSize: 14 },
  row: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
  messageBox: { backgroundColor: '#FEF3C7', padding: 10, borderRadius: 10 },
  messageText: { color: '#92400E', fontSize: 13, textAlign: 'center' },
});