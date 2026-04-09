import { format, isSameDay, isSameMonth, isToday } from "date-fns";
import { ACCENT } from "../../constants/calendarConstants.js";
import { inRange } from "../../utils/calendarUtils.js";

export default function DayCell({
  day,
  currentMonth,
  rangeStart,
  rangeEnd,
  onSelect,
}) {
  const isCurrentMonth = isSameMonth(day, currentMonth);
  const today = isToday(day);
  const isStart = rangeStart && isSameDay(day, rangeStart);
  const isEnd = rangeEnd && isSameDay(day, rangeEnd);
  const inSel = inRange(day, rangeStart, rangeEnd);
  const isWeekend = day.getDay() === 0 || day.getDay() === 6;

  const cellClassName = [
    "calendar-day-cell",
    isCurrentMonth ? "is-current-month" : "is-outside-month",
  ]
    .filter(Boolean)
    .join(" ");

  const buttonClassName = [
    "calendar-day-button",
    isCurrentMonth ? "is-current-month" : "is-outside-month",
    isWeekend && isCurrentMonth ? "is-weekend" : "",
    today ? "is-today" : "",
    isStart ? "is-selected-start" : "",
    isEnd ? "is-selected-end" : "",
    inSel && !isStart && !isEnd ? "is-selected-range" : "",
    isStart && rangeEnd ? "is-range-start" : "",
    isEnd && rangeStart ? "is-range-end" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <td
      onClick={() => isCurrentMonth && onSelect(day)}
      className={cellClassName}
    >
      <div className={buttonClassName}>
        {today && !isStart && !isEnd && (
          <span className="calendar-day-today-dot" />
        )}
        {format(day, "d")}
      </div>
    </td>
  );
}
