# Calendar

This is a React + Vite calendar app with a modular wall-calendar UI. It includes month navigation, range selection, and per-month notes stored in the browser.

## Live Demo & Code
 Live Demo: https://munishwar001.github.io/react-calendar/
## Preview
 vedio Demo : https://drive.google.com/file/d/1EJ8z64hVDbmUV1iN_PpczQ0zwrYTBBCR/view?usp=sharing

## Project Structure
```text
src/
	App.jsx
	App.css
	index.css
	main.jsx
	components/
		Calendar/
			calendar.css
			CalendarGrid.jsx
			DayCell.jsx
			FlipPage.jsx
			NotesPanel.jsx
			WallCalendar.jsx
			wallcalender.jsx
		UI/
			Button.jsx
	constants/
		calendarConstants.js
	hooks/
		useCalendar.js
		useRangeSelection.js
	utils/
		calendarUtils.js
```

### Folder Overview

- `components/Calendar` contains the calendar UI split into reusable parts.
- `components/UI` contains shared UI primitives like the button wrapper.
- `hooks` holds the calendar state and range-selection logic.
- `utils` contains date helpers used by the grid and selection logic.
- `constants` stores shared calendar data such as month images and labels.

## How To Run

Install dependencies first:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run lint checks:

```bash
npm run lint
```

## Notes

- The app uses local storage for monthly notes.
- The calendar navigation and range selection are handled in reusable hooks.
- The main entry component is `src/components/Calendar/WallCalendar.jsx`.
