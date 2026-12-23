import { TutorSession } from '@/types/tutoring';

function toMinutes(hhmm: string): number {
  const [hours, minutes] = hhmm.split(':').map(Number);
  return hours * 60 + minutes;
}

export function hasConflict(
  candidate: TutorSession,
  bookedSessions: TutorSession[]
): TutorSession | null {
  const candStart = toMinutes(candidate.start_time);
  const candEnd = toMinutes(candidate.end_time);

  for (const booked of bookedSessions) {
    if (booked.id === candidate.id) continue;
    if (booked.day !== candidate.day) continue;

    const bookedStart = toMinutes(booked.start_time);
    const bookedEnd = toMinutes(booked.end_time);

    if (candStart < bookedEnd && candEnd > bookedStart) {
      return booked;
    }
  }

  return null;
}