import { Category, TutorSession } from '../types/tutoring';

export type CategoryFilter = Category | 'All';

export function filterSessions(
  sessions: TutorSession[],
  query: string,
  category: CategoryFilter
): TutorSession[] {
  const normalizedQuery = query.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesCategory = category === 'All' || session.category === category;
    const matchesQuery =
      normalizedQuery === '' ||
      session.subject.toLowerCase().includes(normalizedQuery) ||
      session.tutor.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}