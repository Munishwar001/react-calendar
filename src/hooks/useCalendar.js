import { addMonths, subMonths } from "date-fns";
import { useCallback, useMemo, useState } from "react";
import { MONTH_IMAGES } from "../constants/calendarConstants.js";

export function useCalendar(initialMonth = new Date()) {
  const [month, setMonth] = useState(initialMonth);
  const [flipping, setFlipping] = useState(false);
  const [flipDir, setFlipDir] = useState("next");
  const [imgLoaded, setImgLoaded] = useState(false);

  const monthIdx = month.getMonth();
  const heroImg = useMemo(() => MONTH_IMAGES[monthIdx], [monthIdx]);

  const navigate = useCallback(
    (dir) => {
      if (flipping) return;

      setFlipDir(dir);
      setFlipping(true);
      setImgLoaded(false);

      setTimeout(() => {
        setMonth((currentMonth) =>
          dir === "next"
            ? addMonths(currentMonth, 1)
            : subMonths(currentMonth, 1),
        );
        setFlipping(false);
      }, 550);
    },
    [flipping],
  );

  return {
    month,
    heroImg,
    flipping,
    flipDir,
    imgLoaded,
    setImgLoaded,
    navigate,
  };
}
