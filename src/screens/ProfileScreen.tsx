import { useState } from 'react';
import { Image, Linking, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { useBookings } from '@/hooks/useBookings';
import { signOut } from '@/services/authApi';
import { pickLibraryPhoto, takeCameraPhoto } from '@/services/device';
import { useProfileStore } from '@/store/useProfileStore';

export function ProfileScreen() {
  const { session } = useAuth();
  const { bookings } = useBookings();
  const photoUri = useProfileStore((s) => s.photoUri);
  const setPhotoUri = useProfileStore((s) => s.setPhotoUri);
  const [notice, setNotice] = useState<{ text: string; blocked?: boolean } | null>(null);

  const checkedInCount = bookings.filter((b) => b.checked_in).length;

  const handleLibrary = async () => {
    setNotice(null);
    const res = await pickLibraryPhoto();
    if (res.status !== 'granted') {
      setNotice({
        text:
          res.status === 'blocked'
            ? 'Photo library permission is blocked. Open Settings to allow it.'
            : 'Photo library permission was denied.',
        blocked: res.status === 'blocked',
      });
      return;
    }
    if (res.uri) setPhotoUri(res.uri);
  };

  const handleCamera = async () => {
    setNotice(null);
    const res = await takeCameraPhoto();
    if (res.status !== 'granted') {
      setNotice({
        text:
          res.status === 'blocked'
            ? 'Camera permission is blocked. Open Settings to allow it.'
            : 'Camera permission was denied.',
        blocked: res.status === 'blocked',
      });
      return;
    }
    if (res.uri) setPhotoUri(res.uri);
  };

  return (
    <View style={styles.container}>
      {photoUri ? (
        <Image source={{ uri: photoUri }} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, styles.avatarPlaceholder]}>
          <Text style={styles.placeholderText}>No photo</Text>
        </View>
      )}

      <Text style={styles.email}>{session?.user.email ?? 'Student'}</Text>
      <Text style={styles.stats}>
        {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'} ·{' '}
        {checkedInCount} checked in
      </Text>

      <View style={styles.row}>
        <View style={styles.flex}>
          <PrimaryButton label="Choose photo" onPress={handleLibrary} />
        </View>
        <View style={styles.flex}>
          <PrimaryButton label="Take photo" variant="outline" onPress={handleCamera} />
        </View>
      </View>

      {notice && (
        <View style={styles.noticeBox}>
          <Text style={styles.noticeText}>{notice.text}</Text>
          {notice.blocked && (
            <PrimaryButton
              label="Open Settings"
              variant="outline"
              onPress={() => Linking.openSettings()}
            />
          )}
        </View>
      )}

      <View style={styles.logout}>
        <PrimaryButton label="Log out" variant="danger" onPress={() => signOut()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6', alignItems: 'center', padding: 24 },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#FACC15',
    marginTop: 16,
  },
  avatarPlaceholder: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholderText: { color: '#6B7280', fontSize: 13 },
  email: { fontSize: 16, fontWeight: '700', color: '#111827', marginTop: 14 },
  stats: { fontSize: 13, color: '#6B7280', marginTop: 4, marginBottom: 20 },
  row: { flexDirection: 'row', gap: 10, width: '100%' },
  flex: { flex: 1 },
  noticeBox: {
    width: '100%',
    marginTop: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    gap: 10,
  },
  noticeText: { color: '#92400E', fontSize: 13 },
  logout: { marginTop: 'auto', width: '100%' },
});