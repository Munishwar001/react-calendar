export default function FlipPage({ children, flipping, direction }) {
  return (
    <div
      className={`calendar-flip-page ${flipping ? "is-flipping" : ""} ${
        direction === "next" ? "flip-next" : "flip-prev"
      }`}
    >
      {children}
    </div>
  );
}
