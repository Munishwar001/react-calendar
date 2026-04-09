export default function Button({
  children,
  className = "",
  type = "button",
  onClick,
  disabled = false,
  ariaLabel,
  title,
  ...rest
}) {
  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      title={title}
      {...rest}
    >
      {children}
    </button>
  );
}
