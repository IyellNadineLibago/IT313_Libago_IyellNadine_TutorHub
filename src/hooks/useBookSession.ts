import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BOOKINGS_QUERY_KEY } from '@/hooks/useBookings';
import { checkInBooking, createBooking, deleteBooking } from '@/services/bookingsApi';

export function useBookSession() {
  const queryClient = useQueryClient();

  const bookMutation = useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  const cancelMutation = useMutation({
    mutationFn: deleteBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  const checkInMutation = useMutation({
    mutationFn: checkInBooking,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: BOOKINGS_QUERY_KEY });
    },
  });

  return { bookMutation, cancelMutation, checkInMutation };
}