import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { FormField } from '@/components/FormField';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useBookings } from '@/hooks/useBookings';
import { useBookSession } from '@/hooks/useBookSession';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { hasConflict } from '@/utils/hasConflict';

type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { sessions } = useSessions();
  const { bookings } = useBookings();
  const { bookMutation } = useBookSession();

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string; form?: string }>({});

  const session = sessions.find((item) => item.id === sessionId);
  const bookedSessions = sessions.filter((s) =>
    bookings.some((b) => b.session_id === s.id)
  );
  const conflict = session ? hasConflict(session, bookedSessions) : null;

  useLayoutEffect(() => {
    navigation.setOptions({
      title: session ? `Book ${session.subject}` : 'Book Session',
    });
  }, [navigation, session]);

  const handleSubmit = async () => {
    const next: typeof errors = {};
    if (!/^\d{10}$/.test(studentId.trim())) {
      next.studentId = 'A student ID has 10 digits.';
    }
    if (topic.trim().length < 5) {
      next.topic = 'Describe the topic in at least 5 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      await bookMutation.mutateAsync({
        session_id: sessionId,
        student_id: studentId.trim(),
        topic: topic.trim(),
      });
      navigation.goBack();
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : 'Could not book session.' });
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {conflict && (
          <View style={styles.conflictBox}>
            <Text style={styles.conflictTitle}>Schedule conflict</Text>
            <Text style={styles.conflictText}>
              You already booked {conflict.subject} on {conflict.day}{' '}
              {conflict.start_time} – {conflict.end_time}.
            </Text>
          </View>
        )}

        <FormField
          label="Student ID"
          value={studentId}
          onChangeText={setStudentId}
          placeholder="2023301234"
          keyboardType="number-pad"
          maxLength={10}
          error={errors.studentId}
        />
        <FormField
          label="What do you need help with?"
          value={topic}
          onChangeText={setTopic}
          placeholder="Limits and derivatives practice"
          multiline
          numberOfLines={4}
          style={styles.multiline}
          error={errors.topic}
        />

        {errors.form ? <Text style={styles.formError}>{errors.form}</Text> : null}

        <PrimaryButton
          label={conflict ? 'Book anyway' : 'Confirm booking'}
          onPress={handleSubmit}
          loading={bookMutation.isPending}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F3F4F6' },
  container: { padding: 16, flexGrow: 1 },
  conflictBox: {
    backgroundColor: '#FEF3C7',
    borderColor: '#F59E0B',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  conflictTitle: { fontSize: 14, fontWeight: '700', color: '#92400E' },
  conflictText: { fontSize: 13, color: '#92400E', marginTop: 2 },
  multiline: { height: 100, textAlignVertical: 'top' },
  formError: { color: '#DC2626', fontSize: 13, marginBottom: 12 },
});