import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Habit } from '../types';
import HabitGrid from './HabitGrid';
import { formatDate } from '../utils/storage';

interface HabitCardProps {
  habit: Habit;
  onToggleDay: (habitId: string, date: string) => void;
  onDelete: (habitId: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({
  habit,
  onToggleDay,
  onDelete,
}) => {
  const today = formatDate(new Date());
  const isCompletedToday = habit.completedDates.includes(today);

  const handleToggleToday = () => {
    onToggleDay(habit.id, today);
  };

  const handleLongPress = () => {
    Alert.alert(
      'Eliminar hábito',
      `¿Estás seguro de que quieres eliminar "${habit.name}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onDelete(habit.id),
        },
      ]
    );
  };

  const currentStreak = (): number => {
    let streak = 0;
    const today = new Date();
    
    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = formatDate(checkDate);
      
      if (habit.completedDates.includes(dateStr)) {
        streak++;
      } else if (i > 0) {
        break;
      }
    }
    return streak;
  };

  const totalCompleted = habit.completedDates.length;

  return (
    <TouchableOpacity
      style={styles.container}
      onLongPress={handleLongPress}
      activeOpacity={0.9}
    >
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <View style={[styles.colorDot, { backgroundColor: habit.color }]} />
          <Text style={styles.title}>{habit.name}</Text>
        </View>
        <TouchableOpacity
          style={[
            styles.todayButton,
            {
              backgroundColor: isCompletedToday ? habit.color : 'transparent',
              borderColor: habit.color,
            },
          ]}
          onPress={handleToggleToday}
        >
          <Text
            style={[
              styles.todayButtonText,
              { color: isCompletedToday ? '#0d1117' : habit.color },
            ]}
          >
            {isCompletedToday ? '✓' : 'Hoy'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{currentStreak()}</Text>
          <Text style={styles.statLabel}>racha</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{totalCompleted}</Text>
          <Text style={styles.statLabel}>total</Text>
        </View>
      </View>

      <View style={styles.gridContainer}>
        <HabitGrid
          completedDates={habit.completedDates}
          color={habit.color}
          onToggleDay={(date) => onToggleDay(habit.id, date)}
        />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#161b22',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#30363d',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  colorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f0f6fc',
    flex: 1,
  },
  todayButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 2,
    minWidth: 70,
    alignItems: 'center',
  },
  todayButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  stats: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stat: {
    marginRight: 24,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#f0f6fc',
  },
  statLabel: {
    fontSize: 12,
    color: '#8b949e',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  gridContainer: {
    alignItems: 'flex-start',
  },
});

export default HabitCard;

