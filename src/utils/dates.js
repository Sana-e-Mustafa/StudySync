// Turns 5 into '05', so dates always have the same length.
const twoDigits = (number) => String(number).padStart(2, '0');

// Date -> '2027-01-05 18:00'
export function dateToText(date) {
  const day = date.getFullYear() + '-' + twoDigits(date.getMonth() + 1) + '-' + twoDigits(date.getDate());
  const time = twoDigits(date.getHours()) + ':' + twoDigits(date.getMinutes());
  return day + ' ' + time;
}

// '2027-01-05 18:00' -> Date
export function textToDate(text) {
  return new Date(text.replace(' ', 'T'));
}

// (1, 'day') -> '1 day'   (2, 'day') -> '2 days'
const plural = (number, word) => number + ' ' + word + (number === 1 ? '' : 's');

export function isOverdue(deadline, now) {
  return textToDate(deadline) < now;
}

// Gives '2 days 4 hours left', '3 hours 20 min left' or 'Overdue'.
export function getTimeLeft(deadline, now) {
  if (isOverdue(deadline, now)) {
    return 'Overdue';
  }

  const totalMinutes = Math.floor((textToDate(deadline) - now) / 60000);
  const days = Math.floor(totalMinutes / (24 * 60));
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) {
    return plural(days, 'day') + ' ' + plural(hours, 'hour') + ' left';
  }
  if (hours > 0) {
    return plural(hours, 'hour') + ' ' + minutes + ' min left';
  }
  return minutes + ' min left';
}

// Date -> '2027-01-05' (only the day, without the time)
export function dateToDay(date) {
  return dateToText(date).slice(0, 10);
}
