import {
  addDays,
  endOfMonth,
  endOfWeek,
  isAfter,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
} from "date-fns";

export function buildWeeks(month) {
  const start = startOfWeek(startOfMonth(month), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(month), { weekStartsOn: 1 });
  const weeks = [];
  let day = start;

  while (!isAfter(day, end)) {
    const week = [];

    for (let i = 0; i < 7; i += 1) {
      week.push(day);
      day = addDays(day, 1);
    }

    weeks.push(week);
  }

  return weeks;
}

export function inRange(day, start, end) {
  if (!start || !end) return false;

  const [rangeStart, rangeEnd] = isAfter(start, end)
    ? [end, start]
    : [start, end];
  return isWithinInterval(day, { start: rangeStart, end: rangeEnd });
}
