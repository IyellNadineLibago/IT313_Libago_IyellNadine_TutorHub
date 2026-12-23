import { memo } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { TutorSession } from '@/types/tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked?: boolean;
  checkedIn?: boolean;
  conflict?: boolean;
  onPress: () => void;
};

export const SessionCard = memo(function SessionCard({
  session,
  booked = false,
  checkedIn = false,
  conflict = false,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.avatar, { backgroundColor: session.color }]}>
        <Text style={styles.avatarText}>
          {session.subject.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.subject} numberOfLines={1}>
            {session.subject}
          </Text>
          <View style={styles.badges}>
            {checkedIn ? (
              <View style={[styles.badge, styles.checkedInBadge]}>
                <Text style={[styles.badgeText, styles.checkedInText]}>Checked in</Text>
              </View>
            ) : booked ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Booked</Text>
              </View>
            ) : conflict ? (
              <View style={[styles.badge, styles.conflictBadge]}>
                <Text style={[styles.badgeText, styles.conflictText]}>Conflict</Text>
              </View>
            ) : null}
          </View>
        </View>

        <Text style={styles.meta}>
          {session.category} · {session.day} {session.start_time}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {session.description}
        </Text>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: { elevation: 2 },
    }),
  },
  pressed: { opacity: 0.8, transform: [{ scale: 0.99 }] },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  content: { flex: 1 },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  subject: { fontSize: 16, fontWeight: '700', color: '#111827', flexShrink: 1 },
  badges: { flexDirection: 'row', gap: 4 },
  badge: {
    backgroundColor: '#FACC15',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  checkedInBadge: { backgroundColor: '#DCFCE7' },
  checkedInText: { color: '#166534' },
  conflictBadge: { backgroundColor: '#FEE2E2' },
  conflictText: { color: '#991B1B' },
  badgeText: { fontSize: 11, fontWeight: '700', color: '#111827' },
  meta: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  description: { fontSize: 13, color: '#374151', marginTop: 4, lineHeight: 18 },
});