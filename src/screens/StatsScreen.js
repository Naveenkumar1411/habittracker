import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { storage } from '../utils/storage';
import { dateHelpers } from '../utils/dateHelpers';

const StatsScreen = () => {
  const [habits, setHabits] = useState([]);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    const loadedHabits = await storage.getHabits();
    setHabits(loadedHabits);
  };

  const getHabitStats = (habit) => {
    const currentStreak = dateHelpers.calculateStreak(habit.completions);
    const completionRate = dateHelpers.calculateCompletionRate(
      habit.completions,
      habit.createdAt
    );
    const totalCompletions = habit.completions.length;

    // Longest streak
    let longestStreak = 0;
    let tempStreak = 0;
    const sorted = [...habit.completions].sort();

    for (let i = 0; i < sorted.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const prevDate = new Date(sorted[i - 1]);
        const currDate = new Date(sorted[i]);
        const diffDays = Math.floor(
          (currDate - prevDate) / (1000 * 60 * 60 * 24)
        );

        if (diffDays === 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      }
    }

    longestStreak = Math.max(longestStreak, tempStreak);

    return {
      currentStreak,
      longestStreak,
      completionRate,
      totalCompletions,
    };
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Statistics</Text>
        <Text style={styles.headerSubtitle}>Your progress overview</Text>
      </View>

      {/* EMPTY STATE */}
      {habits.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>📊</Text>
          <Text style={styles.emptyStateText}>No stats yet</Text>
          <Text style={styles.emptyStateSubtext}>
            Add habits to see your progress
          </Text>
        </View>
      ) : (
        habits.map((habit) => {
          const stats = getHabitStats(habit);

          return (
            <View key={habit.id} style={styles.habitCard}>
              <View style={styles.habitHeader}>
                <View
                  style={[styles.colorBar, { backgroundColor: habit.color }]}
                />
                <Text style={styles.habitName}>{habit.name}</Text>
              </View>

              {/* Stats Grid */}
              <View style={styles.statsGrid}>
                <View style={styles.statBox}>
                  <Text style={styles.statValue}>🔥 {stats.currentStreak}</Text>
                  <Text style={styles.statLabel}>Current Streak</Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statValue}>⭐ {stats.longestStreak}</Text>
                  <Text style={styles.statLabel}>Longest Streak</Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statValue}>
                    {stats.completionRate}%
                  </Text>
                  <Text style={styles.statLabel}>Completion Rate</Text>
                </View>

                <View style={styles.statBox}>
                  <Text style={styles.statValue}>✓ {stats.totalCompletions}</Text>
                  <Text style={styles.statLabel}>Total Completions</Text>
                </View>
              </View>
            </View>
          );
        })
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },

  header: {
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },

  emptyState: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    marginTop: 100,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },

  habitCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    padding: 16,
    elevation: 3,
  },
  habitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  colorBar: {
    width: 4,
    height: 24,
    borderRadius: 2,
    marginRight: 12,
  },
  habitName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  statBox: {
    width: '50%',
    padding: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

export default StatsScreen;
