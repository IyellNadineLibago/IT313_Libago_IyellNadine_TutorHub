import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, waitFor } from '@testing-library/react-native';
import { SessionsScreen } from '@/screens/SessionsScreen';
import { fetchSessions } from '@/services/sessionsApi';

jest.mock('@/services/sessionsApi', () => ({
  fetchSessions: jest.fn(),
}));

jest.mock('@/hooks/useBookings', () => ({
  useBookings: () => ({ bookings: [], loading: false, refreshing: false, error: null, refetch: jest.fn() }),
}));

function renderScreen() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <NavigationContainer>
        <SessionsScreen />
      </NavigationContainer>
    </QueryClientProvider>
  );
}

describe('SessionsScreen', () => {
  it('shows sessions returned by fetchSessions', async () => {
    (fetchSessions as jest.Mock).mockResolvedValueOnce([
      {
        id: 1,
        subject: 'Data Structures',
        tutor: 'Ana Cruz, BSIT 4',
        category: 'Programming',
        description: 'Linked lists.',
        day: 'Mon',
        start_time: '15:00',
        end_time: '16:30',
        room: 'Lab 2',
        lat: 8.4542,
        lng: 124.6319,
        seats: 5,
        color: '#2563EB',
      },
    ]);

    const { getByText } = await renderScreen();
    
    await waitFor(() => expect(getByText('Data Structures')).toBeTruthy());
  });

  it('shows an error view with Retry when fetchSessions fails', async () => {
    (fetchSessions as jest.Mock).mockRejectedValueOnce(new Error('Network down'));

    const { getByText } = await renderScreen();
    await waitFor(() => expect(getByText('Could not load data')).toBeTruthy());
    expect(getByText('Retry')).toBeTruthy();
  });
});