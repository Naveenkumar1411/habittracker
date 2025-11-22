import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  PanResponder,
} from 'react-native';

const HabitCard = ({ habit, onToggle, onDelete, onDragStart, onDragEnd }) => {
  const today = new Date().toISOString().split('T')[0];
  const isCompleted = habit.completions.includes(today);

  const translateX = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gesture) => {
        return Math.abs(gesture.dx) > 10;
      },
      onPanResponderGrant: () => {
        onDragStart?.();
      },
      onPanResponderMove: (_, gesture) => {
        translateX.setValue(gesture.dx);
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -100) {
          Animated.timing(translateX, {
            toValue: -400,
            duration: 200,
            useNativeDriver: true,
          }).start(() => {
            onDelete(habit.id);
          });
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
        onDragEnd?.();
      },
    })
  ).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onToggle(habit.id);
    });
  };

  return (
    <View style={styles.container}>
      {/* Delete background */}
      <View style={styles.deleteBackground}>
        <Text style={styles.deleteText}>Delete</Text>
      </View>

      {/* Swipeable Animated Card */}
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          { transform: [{ translateX }, { scale }] },
        ]}
      >
        <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
          <View style={styles.cardContent}>
            <View style={styles.habitInfo}>
              <Text style={styles.habitName}>{habit.name}</Text>

              <Text style={styles.streakText}>
                🔥 {dateHelpers.calculateStreak(habit.completions)} day streak
              </Text>
            </View>

            {/* Check box */}
            <View
              style={[
                styles.checkbox,
                isCompleted && styles.checkboxCompleted,
              ]}
            >
              {isCompleted && <Text style={styles.checkmark}>✓</Text>}
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const dateHelpers = {
  calculateStreak(completions) {
    if (completions.length === 0) return 0;

    const sorted = [...completions].sort().reverse();
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < sorted.length; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      const checkStr = checkDate.toISOString().split('T')[0];

      if (sorted.includes(checkStr)) {
        streak++;
      } else {
        break;
      }
    }
    return streak;
  },
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#FF3B30',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 12,
    width: '100%',
    alignItems: 'flex-end',
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  card: {
    borderRadius: 12,
    backgroundColor: '#4C5EF5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  streakText: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  checkbox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#fff',
  },
  checkmark: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
});

export default HabitCard;
