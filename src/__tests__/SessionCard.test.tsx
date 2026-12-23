import { fireEvent, render } from '@testing-library/react-native';
import { SessionCard } from '@/components/SessionCard';
import { TutorSession } from '@/types/tutoring';

const mockSession: TutorSession = {
  id: 1,
  subject: 'Data Structures',
  tutor: 'Ana Cruz, BSIT 4',
  category: 'Programming',
  description: 'Linked lists and trees.',
  day: 'Mon',
  start_time: '15:00',
  end_time: '16:30',
  room: 'ICT Building, Lab 2',
  lat: 8.4542,
  lng: 124.6319,
  seats: 5,
  color: '#2563EB',
};

describe('SessionCard', () => {
  it('renders subject, schedule, and Booked badge', async () => {
    const { getByText } = await render(
      <SessionCard session={mockSession} booked onPress={() => {}} />
    );
    expect(getByText('Data Structures')).toBeTruthy();
    expect(getByText('Booked')).toBeTruthy();
  });

  it('calls onPress when tapped', async () => {
    const onPress = jest.fn();
    const { getByText } = await render(
      <SessionCard session={mockSession} onPress={onPress} />
    );
    fireEvent.press(getByText('Data Structures'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});