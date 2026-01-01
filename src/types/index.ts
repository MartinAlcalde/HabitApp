export interface Habit {
  id: string;
  name: string;
  color: string;
  completedDates: string[]; // formato: 'YYYY-MM-DD'
  createdAt: string;
}

export interface HabitContextType {
  habits: Habit[];
  addHabit: (name: string, color: string) => void;
  toggleHabitDay: (habitId: string, date: string) => void;
  deleteHabit: (habitId: string) => void;
}

