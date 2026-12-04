/**
 * Palmetto Electrician wordmark — SVG text logo with a lightning-bolt mark.
 * Light variant for dark backgrounds via `light` prop.
 */
export function Logo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  const word = light ? "#ffffff" : "#2b1226";
  const sub = light ? "#f5c518" : "#8e2434";
  return (
    <svg
      viewBox="0 0 240 56"
      className={className}
      role="img"
      aria-label="Palmetto Electrician"
    >
      <path d="M14 2 L6 30 H13 L10 54 L24 22 H16 Z" fill="#f5c518" />
      <text
        x="30"
        y="30"
        fontFamily="'Source Serif 4', Georgia, serif"
        fontWeight="700"
        fontSize="26"
        fill={word}
      >
        Palmetto
      </text>
      <text
        x="32"
        y="52"
        fontFamily="'Inter Tight', sans-serif"
        fontWeight="600"
        fontSize="11"
        letterSpacing="6"
        fill={sub}
      >
        ELECTRICIAN
      </text>
    </svg>
  );
}
