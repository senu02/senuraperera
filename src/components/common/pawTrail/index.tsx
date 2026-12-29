const STEPS = 9;
const SECONDS_PER_STEP = 0.5;

/** Leopard tracks that keep walking across the section, left to right. */
export default function PawTrail({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 170"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {Array.from({ length: STEPS }, (_, i) => (
        <g
          key={i}
          transform={`translate(${50 + i * 112} ${(i % 2 ? 48 : 118) - i * 1.5}) rotate(${i % 2 ? 84 : 96})`}
        >
          <g
            className="paw-step"
            style={{
              animationDuration: `${STEPS * SECONDS_PER_STEP}s`,
              animationDelay: `${i * SECONDS_PER_STEP}s`,
            }}
          >
            <path d="M0-3C10-3 14 5 20 12C26 20 19 29 10 26C5 24 3 27 0 27C-3 27-5 24-10 26C-19 29-26 20-20 12C-14 5-10-3 0-3Z" />
            <ellipse cx="-23" cy="-5" rx="6.5" ry="9.5" transform="rotate(-28 -23 -5)" />
            <ellipse cx="-9" cy="-19" rx="7" ry="10.5" transform="rotate(-9 -9 -19)" />
            <ellipse cx="9" cy="-19" rx="7" ry="10.5" transform="rotate(9 9 -19)" />
            <ellipse cx="23" cy="-5" rx="6.5" ry="9.5" transform="rotate(28 23 -5)" />
          </g>
        </g>
      ))}
    </svg>
  );
}
