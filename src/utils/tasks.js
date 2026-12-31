import { textToDate } from './dates';

const weights = { high: 3, medium: 2, low: 1 };

// A bigger score means the task should be studied sooner.
export function getUrgency(task, now) {
  const hoursLeft = (textToDate(task.deadline) - now) / (1000 * 60 * 60);

  // Late tasks always come first, with high priority on top.
  if (hoursLeft <= 0) {
    return 1000 + weights[task.priority];
  }

  // Never divide by less than 0.1, so the score stays below 1000.
  return weights[task.priority] / Math.max(hoursLeft, 0.1);
}

// Copies the list and puts the highest score first.
export function sortByUrgency(tasks, now) {
  return [...tasks].sort((a, b) => getUrgency(b, now) - getUrgency(a, now));
}

// Copies the list and puts the earliest deadline first.
export function sortByDeadline(tasks) {
  return [...tasks].sort((a, b) => textToDate(a.deadline) - textToDate(b.deadline));
}
