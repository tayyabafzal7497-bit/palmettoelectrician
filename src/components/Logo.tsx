/**
 * Palmetto Electrician wordmark — custom badge image mark + wordmark.
 * Light variant for dark backgrounds via `light` prop.
 */
export function Logo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      role="img"
      aria-label="Palmetto Electrician"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-mark.png"
        alt=""
        width={44}
        height={44}
        className="h-full w-auto shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[22px] font-bold tracking-tight ${
            light ? "text-white" : "text-[#2b1226]"
          }`}
        >
          Palmetto
        </span>
        <span
          className={`mt-1 font-sans text-[10px] font-semibold uppercase tracking-[0.38em] ${
            light ? "text-[#f5c518]" : "text-[#8e2434]"
          }`}
        >
          ELECTRICIAN
        </span>
      </span>
    </span>
  );
}
