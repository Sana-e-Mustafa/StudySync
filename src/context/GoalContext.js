import { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { dateToDay } from '../utils/dates';

// The shared box for the daily goal and the minutes studied.
export const GoalContext = createContext();

export function GoalProvider({ children }) {
  const [goal, setGoal] = useState(120);
  // One entry per day, like { '2027-01-01': { minutes: 60, goal: 120 } }
  const [days, setDays] = useState({});
  const [today, setToday] = useState(dateToDay(new Date()));
  const [loading, setLoading] = useState(true);
  const [saveFailed, setSaveFailed] = useState(false);

  // Runs once, when the app opens: read the saved goal and minutes.
  useEffect(() => {
    const loadGoals = async () => {
      try {
        const text = await AsyncStorage.getItem('goals');
        if (text !== null) {
          const saved = JSON.parse(text);
          setGoal(saved.goal);
          setDays(saved.days);
        }
      } catch (error) {
        // The saved data could not be read, so the starting values stay.
      }
      setLoading(false);
    };
    loadGoals();
  }, []);

  // Checks every minute if a new day has started.
  useEffect(() => {
    const timer = setInterval(() => setToday(dateToDay(new Date())), 60000);
    return () => clearInterval(timer);
  }, []);

  const saveGoals = async () => {
    try {
      await AsyncStorage.setItem('goals', JSON.stringify({ goal, days }));
      setSaveFailed(false);
    } catch (error) {
      setSaveFailed(true);
    }
  };

  // Runs every time the goal or the minutes change: save them.
  useEffect(() => {
    if (!loading) {
      saveGoals();
    }
  }, [goal, days, loading]);

  const minutesToday = days[today] ? days[today].minutes : 0;

  // Saves today's minutes together with the goal for that day.
  const setTodayMinutes = (minutes, newGoal) => {
    setDays({ ...days, [today]: { minutes, goal: newGoal } });
  };

  const addMinutes = (amount) => {
    setTodayMinutes(Math.max(minutesToday + amount, 0), goal);
  };

  const changeGoal = (newGoal) => {
    setGoal(newGoal);
    setTodayMinutes(minutesToday, newGoal);
  };

  if (loading) {
    return null;
  }

  return (
    <GoalContext.Provider value={{ goal, days, today, minutesToday, addMinutes, changeGoal, saveFailed, saveGoals }}>
      {children}
    </GoalContext.Provider>
  );
}
