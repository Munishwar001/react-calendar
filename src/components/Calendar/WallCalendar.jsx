import { format } from "date-fns";
import CalendarGrid from "./CalendarGrid.jsx";
import FlipPage from "./FlipPage.jsx";
import NotesPanel from "./NotesPanel.jsx";
import Button from "../UI/Button.jsx";
import { useCalendar } from "../../hooks/useCalendar.js";
import { useRangeSelection } from "../../hooks/useRangeSelection.js";
import "./calendar.css";

export default function WallCalendar() {
  const {
    month,
    heroImg,
    flipping,
    flipDir,
    imgLoaded,
    setImgLoaded,
    navigate,
  } = useCalendar();
  const { clickCount, rangeStart, rangeEnd, handleSelect } =
    useRangeSelection();

  return (
    <>
      <div className="calendar-page">
        <div className="calendar-card">
          <div className="calendar-binding">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="calendar-binding-ring" />
            ))}
          </div>

          <FlipPage flipping={flipping} direction={flipDir}>
            <div className="calendar-hero">
              <img
                key={heroImg}
                src={heroImg}
                alt={format(month, "MMMM")}
                onLoad={() => setImgLoaded(true)}
                className={`calendar-hero-image ${imgLoaded ? "is-loaded" : ""}`}
              />
              <div className="calendar-month-badge">
                <div className="calendar-month-year">
                  {format(month, "yyyy")}
                </div>
                <div className="calendar-month-name">
                  {format(month, "MMMM").toUpperCase()}
                </div>
              </div>

              <Button
                onClick={() => navigate("prev")}
                className="calendar-nav-button is-prev"
                ariaLabel="Previous month"
              >
                ‹
              </Button>
              <Button
                onClick={() => navigate("next")}
                className="calendar-nav-button is-next"
                ariaLabel="Next month"
              >
                ›
              </Button>
            </div>

            <div className="calendar-body">
              <div className="calendar-columns">
                <div className="calendar-notes-col">
                  <NotesPanel
                    month={month}
                    rangeStart={rangeStart}
                    rangeEnd={rangeEnd}
                  />
                </div>

                <div className="calendar-divider" />

                <div className="calendar-grid-col">
                  <CalendarGrid
                    month={month}
                    rangeStart={rangeStart}
                    rangeEnd={rangeEnd}
                    onSelect={handleSelect}
                  />
                </div>
              </div>

              <div className="calendar-hint">
                {clickCount === 0 && "Click a date to start a range selection"}
                {clickCount === 1 && "Click another date to set end of range"}
                {clickCount === 2 && "Click any date to reset selection"}
              </div>
            </div>
          </FlipPage>
        </div>
      </div>
    </>
  );
}
