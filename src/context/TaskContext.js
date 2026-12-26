import { createContext, useReducer } from 'react';
import { dummyTasks } from '../data/dummyTasks';

// The shared box that any screen can open to get the tasks.
export const TaskContext = createContext();

// Takes the current tasks and an action, and returns the new tasks.
function taskReducer(tasks, action) {
  switch (action.type) {
    case 'ADD_TASK':
      return [...tasks, action.task];
    default:
      return tasks;
  }
}

// Wraps the app and shares the tasks with every screen inside it.
export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, dummyTasks);

  return (
    <TaskContext.Provider value={{ tasks, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
}
