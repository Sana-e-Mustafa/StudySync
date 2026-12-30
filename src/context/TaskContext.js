import { createContext, useEffect, useReducer, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, fonts } from '../theme';

// The shared box that any screen can open to get the tasks.
export const TaskContext = createContext();

// Takes the current tasks and an action, and returns the new tasks.
function taskReducer(tasks, action) {
  switch (action.type) {
    case 'LOAD_TASKS':
      return action.tasks;
    case 'ADD_TASK':
      return [...tasks, action.task];
    case 'UPDATE_TASK':
      return tasks.map((t) => (t.id === action.task.id ? action.task : t));
    case 'DELETE_TASK':
      return tasks.filter((t) => t.id !== action.id);
    case 'TOGGLE_DONE':
      return tasks.map((t) =>
        t.id === action.id ? { ...t, done: !t.done, doneOn: t.done ? '' : action.date } : t
      );
    default:
      return tasks;
  }
}

// Wraps the app and shares the tasks with every screen inside it.
export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [loading, setLoading] = useState(true);
  const [saveFailed, setSaveFailed] = useState(false);

  // Runs once, when the app opens: read the saved tasks.
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const text = await AsyncStorage.getItem('tasks');
        if (text !== null) {
          dispatch({ type: 'LOAD_TASKS', tasks: JSON.parse(text) });
        }
      } catch (error) {
        // The saved data could not be read, so the list stays empty.
      }
      setLoading(false);
    };
    loadTasks();
  }, []);

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(tasks));
      setSaveFailed(false);
    } catch (error) {
      setSaveFailed(true);
    }
  };

  // Runs every time the tasks change: save them.
  useEffect(() => {
    if (!loading) {
      saveTasks();
    }
  }, [tasks, loading]);

  if (loading) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Loading your tasks...</Text>
      </View>
    );
  }

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
      {saveFailed && (
        <TouchableOpacity style={styles.error} onPress={saveTasks}>
          <Text style={styles.errorText}>Could not save. Try again.</Text>
        </TouchableOpacity>
      )}
    </TaskContext.Provider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  loadingText: { fontFamily: fonts.semiBold, fontSize: 16, color: colors.muted },
  error: { position: 'absolute', left: 16, right: 16, bottom: 110, backgroundColor: colors.overdue, borderRadius: 16, padding: 14 },
  errorText: { fontFamily: fonts.semiBold, color: '#fff', textAlign: 'center' },
});
