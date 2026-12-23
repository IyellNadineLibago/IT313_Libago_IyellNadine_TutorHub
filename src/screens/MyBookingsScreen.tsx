import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMemo } from 'react';
import { SectionList, StyleSheet, Text, View } from 'react-native';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { Day, TutorSession } from '@/types/tutoring';

const DAY_ORDER: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
type Nav = NativeStackNavigationProp<RootStackParamList>;

export function MyBookingsScreen() {
  const navigation = useNavigation<Nav>();
  const { sessions } = useSessions();
  const { bookings, loading, refreshing, error, refetch } = useBookings();

  const sections = useMemo(() => {
    const bookedSessions: TutorSession[] = sessions.filter((s) =>
      bookings.some((b) => b.session_id === s.id)
    );
    return DAY_ORDER.map((day) => ({
      title: day,
      data: bookedSessions.filter((s) => s.day === day),
    })).filter((section) => section.data.length > 0);
  }, [sessions, bookings]);

  if (loading && bookings.length === 0) return <StatusView loading />;
  if (error && bookings.length === 0) return <StatusView error={error} onRetry={refetch} />;

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        renderItem={({ item }) => {
          const booking = bookings.find((b) => b.session_id === item.id);
          return (
            <SessionCard
              session={item}
              booked
              checkedIn={booking?.checked_in}
              onPress={() =>
                navigation.navigate('SessionDetails', { sessionId: item.id })
              }
            />
          );
        }}
        refreshing={refreshing}
        onRefresh={refetch}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.empty}>You have no booked sessions yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', paddingHorizontal: 16 },
  listContent: { paddingTop: 12, paddingBottom: 24 },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B1464',
    marginTop: 8,
    marginBottom: 8,
  },
  empty: { textAlign: 'center', color: '#6B7280', marginTop: 40, fontSize: 15 },
});