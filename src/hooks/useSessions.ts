import { useQuery } from '@tanstack/react-query';
import { fetchSessions } from '@/services/sessionsApi';

export const SESSIONS_QUERY_KEY = ['sessions'] as const;

export function useSessions() {
  const query = useQuery({
    queryKey: SESSIONS_QUERY_KEY,
    queryFn: fetchSessions,
    staleTime: 1000 * 60 * 5,
  });

  return {
    sessions: query.data ?? [],
    loading: query.isLoading,
    refreshing: query.isRefetching,
    error: query.error instanceof Error ? query.error.message : null,
    refetch: query.refetch,
  };
}