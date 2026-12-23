import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ProfileState = {
  photoUri: string | null;
  reminderIds: Record<number, string>;
  setPhotoUri: (uri: string | null) => void;
  setReminderId: (sessionId: number, notificationId: string | null) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photoUri: null,
      reminderIds: {},
      setPhotoUri: (photoUri) => set({ photoUri }),
      setReminderId: (sessionId, notificationId) =>
        set((state) => {
          const next = { ...state.reminderIds };
          if (notificationId) {
            next[sessionId] = notificationId;
          } else {
            delete next[sessionId];
          }
          return { reminderIds: next };
        }),
    }),
    {
      name: 'tutorhub:profile:v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);