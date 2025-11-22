import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import HabitCard from "../components/HabitCard";
import AddHabitModal from "../components/AddHabitModal";
import { storage } from "../utils/storage";
import { dateHelpers } from "../utils/dateHelpers";

const HomeScreen = () => {
  const [habits, setHabits] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    loadHabits();
  }, []);

  const loadHabits = async () => {
    const loadedHabits = await storage.getHabits();
    setHabits(loadedHabits.sort((a, b) => a.order - b.order));
  };

  const addHabit = async (newHabit) => {
    const habit = {
      id: Date.now().toString(),
      name: newHabit.name,
      color: newHabit.color,
      createdAt: dateHelpers.getToday(),
      completions: [],
      order: habits.length,
    };

    const updatedHabits = [...habits, habit];
    setHabits(updatedHabits);
    await storage.saveHabits(updatedHabits);
  };

  const toggleHabit = async (habitId) => {
    const today = dateHelpers.getToday();

    const updatedHabits = habits.map((habit) => {
      if (habit.id === habitId) {
        const completions = habit.completions.includes(today)
          ? habit.completions.filter((d) => d !== today)
          : [...habit.completions, today];
        return { ...habit, completions };
      }
      return habit;
    });

    setHabits(updatedHabits);
    await storage.saveHabits(updatedHabits);
  };

  const deleteHabit = async (habitId) => {
    const updatedHabits = habits.filter((hab) => hab.id !== habitId);
    setHabits(updatedHabits);
    await storage.saveHabits(updatedHabits);
  };

  const today = new Date();
  const formattedDate = `${dateHelpers.getMonthName(
    today.getMonth()
  )} ${today.getDate()}, ${today.getFullYear()}`;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Habits</Text>
        <Text style={styles.headerSubtitle}>{formattedDate}</Text>
      </View>

      {/* Empty State */}
      {habits.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateIcon}>🎯</Text>
          <Text style={styles.emptyStateText}>No habits yet</Text>
          <Text style={styles.emptyStateSubtext}>
            Tap the + button to add your first habit
          </Text>
        </View>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              onToggle={toggleHabit}
              onDelete={deleteHabit}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>

      {/* Add Habit Modal */}
      <AddHabitModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={addHabit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#333",
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#666",
    marginTop: 4,
  },
  listContent: {
    paddingVertical: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyStateIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
  },
  fabIcon: {
    fontSize: 32,
    color: "#fff",
    fontWeight: "300",
  },
});

export default HomeScreen;
