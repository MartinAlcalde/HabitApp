import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { getLastNDays, formatDate } from '../utils/storage';

interface HabitGridProps {
  completedDates: string[];
  color: string;
  onToggleDay: (date: string) => void;
}

const WEEKS_TO_SHOW = 12;
const DAYS_PER_WEEK = 7;
const CELL_SIZE = 14;
const CELL_GAP = 3;

const HabitGrid: React.FC<HabitGridProps> = ({
  completedDates,
  color,
  onToggleDay,
}) => {
  const totalDays = WEEKS_TO_SHOW * DAYS_PER_WEEK;
  const days = getLastNDays(totalDays);

  // Organizar días en semanas (columnas)
  const weeks: Date[][] = [];
  for (let i = 0; i < days.length; i += DAYS_PER_WEEK) {
    weeks.push(days.slice(i, i + DAYS_PER_WEEK));
  }

  const isCompleted = (date: Date): boolean => {
    return completedDates.includes(formatDate(date));
  };

  const getOpacity = (date: Date): number => {
    return isCompleted(date) ? 1 : 0.15;
  };

  const dayLabels = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];

  return (
    <View style={styles.container}>
      <View style={styles.dayLabels}>
        {dayLabels.map((label, index) => (
          <Text key={index} style={styles.dayLabel}>
            {index % 2 === 0 ? label : ''}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.week}>
            {week.map((day, dayIndex) => {
              const dateStr = formatDate(day);
              const completed = isCompleted(day);
              return (
                <TouchableOpacity
                  key={dayIndex}
                  style={[
                    styles.cell,
                    {
                      backgroundColor: color,
                      opacity: getOpacity(day),
                    },
                  ]}
                  onPress={() => onToggleDay(dateStr)}
                  activeOpacity={0.7}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  dayLabels: {
    marginRight: 6,
    justifyContent: 'space-between',
    height: DAYS_PER_WEEK * (CELL_SIZE + CELL_GAP) - CELL_GAP,
  },
  dayLabel: {
    fontSize: 10,
    color: '#8b949e',
    height: CELL_SIZE,
    lineHeight: CELL_SIZE,
  },
  grid: {
    flexDirection: 'row',
  },
  week: {
    flexDirection: 'column',
    marginRight: CELL_GAP,
  },
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderRadius: 3,
    marginBottom: CELL_GAP,
  },
});

export default HabitGrid;

