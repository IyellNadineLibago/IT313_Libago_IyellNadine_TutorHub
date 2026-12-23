import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback, useMemo } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { StatusView } from '@/components/StatusView';
import { useBookings } from '@/hooks/useBookings';
import { useSessions } from '@/hooks/useSessions';
import { RootStackParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { TutorSession } from '@/types/tutoring';
import { CategoryFilter, filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function SessionsScreen() {
  const navigation = useNavigation<Nav>();
  const { sessions, loading, refreshing, error, refetch } = useSessions();
  const { bookings } = useBookings();

  const query = useFilterStore((state) => state.query);
  const category = useFilterStore((state) => state.category);
  const setQuery = useFilterStore((state) => state.setQuery);
  const setCategory = useFilterStore((state) => state.setCategory);
  const clear = useFilterStore((state) => state.clear);

  const filtered = useMemo(
    () => filterSessions(sessions, query, category),
    [sessions, query, category]
  );

  const bookedSessions = useMemo(
    () => sessions.filter((s) => bookings.some((b) => b.session_id === s.id)),
    [sessions, bookings]
  );

  const handlePress = useCallback(
    (sessionId: number) => {
      navigation.navigate('SessionDetails', { sessionId });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }: { item: TutorSession }) => {
      const booking = bookings.find((b) => b.session_id === item.id);
      const conflict = !booking && hasConflict(item, bookedSessions) !== null;
      return (
        <SessionCard
          session={item}
          booked={Boolean(booking)}
          checkedIn={booking?.checked_in}
          conflict={conflict}
          onPress={() => handlePress(item.id)}
        />
      );
    },
    [bookings, bookedSessions, handlePress]
  );

  if (loading && sessions.length === 0) return <StatusView loading />;
  if (error && sessions.length === 0) return <StatusView error={error} onRetry={refetch} />;

  const hasActiveFilter = query.trim().length > 0 || category !== 'All';

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search subject or tutor"
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
          autoCapitalize="none"
        />
        {hasActiveFilter && (
          <Pressable
            onPress={clear}
            style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chipRow}
        contentContainerStyle={styles.chipContent}
      >
        {CATEGORIES.map((item) => (
          <FilterChip
            key={item}
            label={item}
            selected={category === item}
            onPress={() => setCategory(item)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshing={refreshing}
        onRefresh={refetch}
        ListHeaderComponent={
          <Text style={styles.headerText}>
            {filtered.length} {filtered.length === 1 ? 'session' : 'sessions'} this week
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No sessions match your search.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', paddingHorizontal: 16, paddingTop: 12 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  searchInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
  },
  clearText: { fontSize: 13, fontWeight: '600', color: '#1B1464' },
  pressed: { opacity: 0.75 },
  chipRow: { flexGrow: 0, marginTop: 12 },
  chipContent: { paddingVertical: 2 },
  listContent: { paddingTop: 12, paddingBottom: 24 },
  headerText: { fontSize: 13, color: '#6B7280', marginBottom: 10 },
  emptyText: { textAlign: 'center', color: '#6B7280', fontSize: 15, marginTop: 32 },
});