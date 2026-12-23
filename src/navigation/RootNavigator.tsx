import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '@/context/AuthContext';
import { BookSessionScreen } from '@/screens/BookSessionScreen';
import { SessionDetailsScreen } from '@/screens/SessionDetailsScreen';
import { SplashScreen } from '@/screens/SplashScreen';
import { AppTabs } from './AppTabs';
import { AuthStack } from './AuthStack';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { session, loading } = useAuth();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {session ? (
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#1B1464' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: '700' },
          }}
        >
          <Stack.Screen name="Tabs" component={AppTabs} options={{ headerShown: false }} />
          <Stack.Screen
            name="SessionDetails"
            component={SessionDetailsScreen}
            options={{ title: 'Session Details' }}
          />
          <Stack.Screen
            name="BookSession"
            component={BookSessionScreen}
            options={{ title: 'Book Session', presentation: 'modal' }}
          />
        </Stack.Navigator>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}