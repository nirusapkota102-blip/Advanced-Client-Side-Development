export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface FitnessClass {
  id: string;
  name: string;
  instructor: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm (24-hour)
  durationMinutes: number;
  capacity: number;
  booked: number;
  level: Level;
}
