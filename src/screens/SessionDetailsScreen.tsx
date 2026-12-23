import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useLayoutEffect } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessions } = useSessions();
  const session = sessions.find((item) => item.id === sessionId);
  const { sessionId } = route.params;


  useLayoutEffect(() => {
    if (session) {
      navigation.setOptions({ title: session.subject });
    }
  }, [navigation, session]);

  if (!session) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFound}>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.bannerLetter}>
          {session.subject.charAt(0).toUpperCase()}
        </Text>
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

      <Pressable
        onPress={() =>
          navigation.navigate('BookSession', { sessionId: session.id })
        }
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Book this session</Text>
      </Pressable>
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
  button: {
    backgroundColor: '#1B1464',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});