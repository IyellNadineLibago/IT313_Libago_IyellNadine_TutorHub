import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export type PermissionOutcome = 'granted' | 'denied' | 'blocked';

export async function pickLibraryPhoto(): Promise<{
  status: PermissionOutcome;
  uri: string | null;
}> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return { status: permission.canAskAgain ? 'denied' : 'blocked', uri: null };
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });
  if (result.canceled) return { status: 'granted', uri: null };
  return { status: 'granted', uri: result.assets[0]?.uri ?? null };
}

export async function takeCameraPhoto(): Promise<{
  status: PermissionOutcome;
  uri: string | null;
}> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    return { status: permission.canAskAgain ? 'denied' : 'blocked', uri: null };
  }
  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.7,
  });
  if (result.canceled) return { status: 'granted', uri: null };
  return { status: 'granted', uri: result.assets[0]?.uri ?? null };
}

export async function getCurrentPosition(): Promise<{
  status: PermissionOutcome;
  lat?: number;
  lng?: number;
}> {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (!permission.granted) {
    return { status: permission.canAskAgain ? 'denied' : 'blocked' };
  }
  const loc = await Location.getCurrentPositionAsync({});
  return {
    status: 'granted',
    lat: loc.coords.latitude,
    lng: loc.coords.longitude,
  };
}

export async function scheduleSessionReminder(
  subject: string,
  room: string
): Promise<{ status: PermissionOutcome; id: string | null }> {
  const permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) {
    return { status: permission.canAskAgain ? 'denied' : 'blocked', id: null };
  }
  const id = await Notifications.scheduleNotificationAsync({
    content: {
      title: `TutorHub Reminder: ${subject}`,
      body: `Head over to ${room} for your tutoring session.`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 5,
    },
  });
  return { status: 'granted', id };
}

export async function cancelSessionReminder(notificationId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}