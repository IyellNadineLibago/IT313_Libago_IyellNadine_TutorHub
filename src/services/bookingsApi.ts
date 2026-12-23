import { supabase } from '@/services/supabase';
import { Booking } from '@/types/tutoring';

export async function fetchBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function createBooking(input: {
  session_id: number;
  student_id: string;
  topic: string;
}): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert(input)
    .select()
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new Error('You already booked this session.');
    }
    throw new Error(error.message);
  }
  return data;
}

export async function checkInBooking(bookingId: number): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .update({ checked_in: true })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function deleteBooking(bookingId: number): Promise<void> {
  const { error } = await supabase.from('bookings').delete().eq('id', bookingId);
  if (error) throw new Error(error.message);
}