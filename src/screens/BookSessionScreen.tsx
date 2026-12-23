import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';
import { FormField } from '@/components/FormField';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
type Props = NativeStackScreenProps<RootStackParamList, 'BookSession'>;

export function BookSessionScreen({ route, navigation }: Props) {
  const { sessions } = useSessions();
const session = sessions.find((item) => item.id === sessionId);
  const { sessionId } = route.params;
  

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [errors, setErrors] = useState<{ studentId?: string; topic?: string }>({});

  useLayoutEffect(() => {
    navigation.setOptions({
      title: session ? `Book ${session.subject}` : 'Book Session',
    });
  }, [navigation, session]);

  const handleSubmit = () => {
    const nextErrors: { studentId?: string; topic?: string } = {};

    if (!/^\d{10}$/.test(studentId.trim())) {
      nextErrors.studentId = 'A student ID has 10 digits.';
    }
    if (topic.trim().length < 5) {
      nextErrors.topic = 'Describe the topic in at least 5 characters.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    Alert.alert(
      'Booking Confirmed',
      `Booked ${session?.subject ?? 'session'} for student ${studentId.trim()}.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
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

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={styles.buttonText}>Confirm booking</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#F3F4F6' },
  container: { padding: 16, flexGrow: 1 },
  multiline: { height: 100, textAlignVertical: 'top' },
  button: {
    backgroundColor: '#1B1464',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});