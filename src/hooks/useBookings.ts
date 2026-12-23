import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { fetchBookings } from '@/services/bookingsApi';

export const BOOKINGS_QUERY_KEY = ['bookings'] as const;

export function useBookings() {
  const { session } = useAuth();

  const query = useQuery({
    queryKey: [...BOOKINGS_QUERY_KEY, session?.user.id ?? 'anon'],
    queryFn: fetchBookings,
    enabled: Boolean(session),
    staleTime: 1000 * 60 * 2,
  });

  return {
    bookings: query.data ?? [],
    loading: query.isLoading,
    refreshing: query.isRefetching,
    error: query.error instanceof Error ? query.error.message : null,
    refetch: query.refetch,
  };
}