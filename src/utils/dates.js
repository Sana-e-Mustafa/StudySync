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
