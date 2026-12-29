// Leopard-coat pattern: broken, uneven rings scattered on a jittered grid.
// Seeded so the server and client always draw the same coat.
const WIDTH = 1200;
const HEIGHT = 760;
const HALF = 52; // half the box that holds one rosette
const WAVE_SECONDS = 7;

function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function buildCoat() {
  const random = createRandom(98);
  const rosettes: {
    cx: number;
    cy: number;
    marks: { d: string; width: number }[];
  }[] = [];
  const step = 92;

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 14; col++) {
      const cx = col * step + (row % 2) * (step / 2) + (random() - 0.5) * 26;
      const cy = row * step * 0.88 + (random() - 0.5) * 26;
      const radius = 20 + random() * 11;
      const squash = 0.75 + random() * 0.25;
      const segments = random() > 0.45 ? 3 : 4;
      let angle = random() * Math.PI * 2;
      const marks: { d: string; width: number }[] = [];

      for (let i = 0; i < segments; i++) {
        const sweep = ((Math.PI * 2) / segments) * (0.45 + random() * 0.25);
        const point = (a: number, r: number) =>
          `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r * squash).toFixed(1)}`;
        marks.push({
          d: `M${point(angle, radius)}Q${point(angle + sweep / 2, radius * (1.15 + random() * 0.25))} ${point(angle + sweep, radius)}`,
          width: Math.round(9 + random() * 6),
        });
        angle += (Math.PI * 2) / segments;
      }

      if (cx - HALF < WIDTH && cy - HALF < HEIGHT) {
        rosettes.push({ cx, cy, marks });
      }
    }
  }
  return rosettes;
}

const coat = buildCoat();

const percent = (value: number, total: number) =>
  `${((value / total) * 100).toFixed(2)}%`;

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
} as const;

export default function Rosettes({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      {...strokeProps}
    >
      {coat.map(({ cx, cy, marks }, i) => (
        <g key={i} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
          {marks.map((mark, j) => (
            <path key={j} d={mark.d} strokeWidth={mark.width} />
          ))}
        </g>
      ))}
    </svg>
  );
}

// The same coat with every rosette turning and glowing in a diagonal wave.
// Each one is its own element so the browser can animate it without repainting.
export function AnimatedRosettes({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rosette-coat pointer-events-none overflow-hidden ${className}`}
    >
      <div
        className="rosette-canvas"
        style={{ "--coat-ratio": WIDTH / HEIGHT } as React.CSSProperties}
      >
        {coat.map(({ cx, cy, marks }, i) => (
          <svg
            key={i}
            viewBox={`${-HALF} ${-HALF} ${HALF * 2} ${HALF * 2}`}
            className="rosette-wave"
            style={{
              left: percent(cx - HALF, WIDTH),
              top: percent(cy - HALF, HEIGHT),
              width: percent(HALF * 2, WIDTH),
              // Starts part-way through, later along the diagonal.
              animationDuration: `${WAVE_SECONDS}s`,
              animationDelay: `${(((cx + cy - 2200) / 1100) * WAVE_SECONDS).toFixed(2)}s`,
            }}
            {...strokeProps}
          >
            {marks.map((mark, j) => (
              <path key={j} d={mark.d} strokeWidth={mark.width} />
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}
