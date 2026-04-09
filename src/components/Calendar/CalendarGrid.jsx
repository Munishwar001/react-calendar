import DayCell from "./DayCell.jsx";
import { DAYS } from "../../constants/calendarConstants.js";
import { buildWeeks } from "../../utils/calendarUtils.js";

export default function CalendarGrid({
  month,
  rangeStart,
  rangeEnd,
  onSelect,
}) {
  const weeks = buildWeeks(month);

  return (
    <table className="calendar-grid">
      <thead className="calendar-grid-head">
        <tr>
          {DAYS.map((day) => (
            <th
              key={day}
              className={day === "SAT" || day === "SUN" ? "is-weekend" : ""}
            >
              {day}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {weeks.map((week, weekIndex) => (
          <tr key={weekIndex}>
            {week.map((day, dayIndex) => (
              <DayCell
                key={dayIndex}
                day={day}
                currentMonth={month}
                rangeStart={rangeStart}
                rangeEnd={rangeEnd}
                onSelect={onSelect}
              />
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
