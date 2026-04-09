import { format } from "date-fns";
import { useCallback, useEffect, useState } from "react";
import { ACCENT } from "../../constants/calendarConstants.js";

export default function NotesPanel({ month, rangeStart, rangeEnd }) {
  const key = `cal-notes-${format(month, "yyyy-MM")}`;
  const [text, setText] = useState(() => {
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    const saved = (() => {
      try {
        return localStorage.getItem(key) || "";
      } catch {
        return "";
      }
    })();

    setText(saved);
  }, [key]);

  const save = useCallback(
    (value) => {
      setText(value);
      try {
        localStorage.setItem(key, value);
      } catch {
        // ignore storage failures
      }
    },
    [key],
  );

  const rangeLabel =
    rangeStart && rangeEnd
      ? `${format(rangeStart, "MMM d")} – ${format(rangeEnd, "MMM d")}`
      : rangeStart
        ? format(rangeStart, "MMM d")
        : null;

  return (
    <div>
      <div className="calendar-notes-title">
        <span>Notes</span>
        {rangeLabel && (
          <span className="calendar-notes-badge">{rangeLabel}</span>
        )}
      </div>
      <div className="calendar-notes-wrap">
        <textarea
          value={text}
          onChange={(event) => save(event.target.value)}
          placeholder="Add your notes here…"
          className="calendar-notes-textarea"
        />
      </div>
    </div>
  );
}
