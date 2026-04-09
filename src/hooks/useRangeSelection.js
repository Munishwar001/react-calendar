import { isBefore } from "date-fns";
import { useCallback, useState } from "react";

export function useRangeSelection() {
  const [rangeStart, setRangeStart] = useState(null);
  const [rangeEnd, setRangeEnd] = useState(null);
  const [clickCount, setClickCount] = useState(0);

  const handleSelect = useCallback(
    (day) => {
      const next = clickCount + 1;

      if (next === 1) {
        setRangeStart(day);
        setRangeEnd(null);
        setClickCount(1);
        return;
      }

      if (next === 2) {
        if (rangeStart && isBefore(day, rangeStart)) {
          setRangeEnd(rangeStart);
          setRangeStart(day);
        } else {
          setRangeEnd(day);
        }

        setClickCount(2);
        return;
      }

      setRangeStart(null);
      setRangeEnd(null);
      setClickCount(0);
    },
    [clickCount, rangeStart],
  );

  return {
    clickCount,
    rangeStart,
    rangeEnd,
    handleSelect,
  };
}
