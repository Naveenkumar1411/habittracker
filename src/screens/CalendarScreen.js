import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { storage } from '../utils/storage';
import { dateHelpers } from '../utils/dateHelpers';

const CalendarScreen = () => {
  const [habits, setHabits] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    const loadedHabits = await storage.getHabits();
    setHabits(loadedHabits);
  };

  const getDaysArray = () => {
    const daysInMonth = dateHelpers.getDaysInMonth(currentYear, currentMonth);
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const days = [];

    // empty placeholders before 1st
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // actual days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const isDateCompleted = (habit, day) => {
    if (!day) return false;
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return habit.completions.includes(dateStr);
  };

  const changeMonth = direction => {
    if (direction === 'prev') {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    } else {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    }
  };

  const days = getDaysArray();
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <ScrollView style={styles.container}>

      {/* MONTH HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => changeMonth('prev')}>
          <Text style={styles.navButton}>←</Text>
        </TouchableOpacity>

        <Text style={styles.monthTitle}>
          {dateHelpers.getMonthName(currentMonth)} {currentYear}
        </Text>

        <TouchableOpacity onPress={() => changeMonth('next')}>
          <Text style={styles.navButton}>→</Text>
        </TouchableOpacity>
      </View>

      {/* HABIT WISE CALENDAR */}
      {habits.map(habit => (
        <View key={habit.id} style={styles.habitSection}>

          {/* Habit Name */}
          <View style={styles.habitHeader}>
            <View style={[styles.colorDot, { backgroundColor: habit.color }]} />
            <Text style={styles.habitName}>{habit.name}</Text>
          </View>

          {/* Week Day Headers */}
          <View style={styles.weekDaysContainer}>
            {weekDays.map((d, i) => (
              <Text key={i} style={styles.weekDay}>{d}</Text>
            ))}
          </View>

          {/* Calendar Grid */}
          <View style={styles.calendarGrid}>
            {days.map((day, index) => (
              <View key={index} style={styles.dayCell}>
                <View style={styles.dayContent}>
                  {day && <Text style={styles.dayNumber}>{day}</Text>}

                  {/* Completed Dot */}
                  {day && isDateCompleted(habit, day) && (
                    <View
                      style={[
                        styles.completionDot,
                        { backgroundColor: habit.color }
                      ]}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>

        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },

  navButton: {
    fontSize: 26,
    color: '#007AFF',
    fontWeight: '600',
  },

  monthTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },

  habitSection: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },

  habitHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },

  colorDot: { width: 12, height: 12, borderRadius: 6, marginRight: 8 },

  habitName: { fontSize: 18, fontWeight: '600', color: '#333' },

  weekDaysContainer: { flexDirection: 'row', marginBottom: 8 },

  weekDay: { flex: 1, textAlign: 'center', fontWeight: '600', color: '#666' },

  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },

  dayCell: { width: '14.28%', aspectRatio: 1, padding: 2 },

  dayContent: {
    flex: 1, alignItems: 'center', justifyContent: 'center', position: 'relative'
  },

  dayNumber: { fontSize: 14, color: '#333' },

  completionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    position: 'absolute',
    bottom: 2,
  },
});

export default CalendarScreen;
