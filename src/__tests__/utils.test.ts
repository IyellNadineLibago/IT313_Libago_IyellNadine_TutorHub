import { TutorSession } from '@/types/tutoring';
import { distanceM } from '@/utils/distance';
import { filterSessions } from '@/utils/filterSessions';
import { hasConflict } from '@/utils/hasConflict';

const sample: TutorSession[] = [
  {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ana Cruz, BSIT 4',
    category: 'Programming',
    description: 'Trees and graphs.',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'Lab 2',
    lat: 8.4542,
    lng: 124.6319,
    seats: 5,
    color: '#2563EB',
  },
  {
    id: 2,
    subject: 'Calculus 1',
    tutor: 'Miguel Santos, BSCE 3',
    category: 'Math',
    description: 'Limits and derivatives.',
    day: 'Mon',
    start_time: '15:30',
    end_time: '17:00',
    room: 'Room 201',
    lat: 8.4549,
    lng: 124.6325,
    seats: 8,
    color: '#7C3AED',
  },
  {
    id: 3,
    subject: 'Discrete Math',
    tutor: 'Nina Flores, BSCS 4',
    category: 'Math',
    description: 'Proofs.',
    day: 'Mon',
    start_time: '16:30',
    end_time: '18:00',
    room: 'Room 201',
    lat: 8.4549,
    lng: 124.6325,
    seats: 5,
    color: '#DB2777',
  },
];

describe('filterSessions', () => {
  it('filters by query case-insensitively and combines with category', () => {
    expect(filterSessions(sample, 'miguel', 'Math')).toHaveLength(1);
    expect(filterSessions(sample, 'miguel', 'Programming')).toHaveLength(0);
    expect(filterSessions(sample, '', 'All')).toHaveLength(3);
  });
});

describe('hasConflict', () => {
  it('detects overlapping sessions on the same day', () => {
    expect(hasConflict(sample[1], [sample[0]])?.id).toBe(1);
  });

  it('does not flag touching times', () => {
    expect(hasConflict(sample[2], [sample[0]])).toBeNull();
  });

  it('returns null for different days and empty booked list', () => {
    const tuesday = { ...sample[1], day: 'Tue' as const };
    expect(hasConflict(tuesday, [sample[0]])).toBeNull();
    expect(hasConflict(sample[1], [])).toBeNull();
  });
});

describe('distanceM', () => {
  it('returns 0 for identical coordinates and positive distance otherwise', () => {
    expect(distanceM(8.4542, 124.6319, 8.4542, 124.6319)).toBe(0);
    expect(distanceM(8.4542, 124.6319, 8.4549, 124.6325)).toBeGreaterThan(0);
  });
});