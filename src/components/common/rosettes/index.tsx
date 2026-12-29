// Leopard-coat pattern: broken, uneven rings scattered on a jittered grid.
// Seeded so the server and client always draw the same coat.
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function buildCoat() {
  const random = createRandom(98);
  const marks: { d: string; width: number }[] = [];
  const step = 92;

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 14; col++) {
      const cx = col * step + (row % 2) * (step / 2) + (random() - 0.5) * 26;
      const cy = row * step * 0.88 + (random() - 0.5) * 26;
      const radius = 20 + random() * 11;
      const squash = 0.75 + random() * 0.25;
      const segments = random() > 0.45 ? 3 : 4;
      let angle = random() * Math.PI * 2;

      for (let i = 0; i < segments; i++) {
        const sweep = ((Math.PI * 2) / segments) * (0.45 + random() * 0.25);
        const point = (a: number, r: number) =>
          `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r * squash).toFixed(1)}`;
        marks.push({
          d: `M${point(angle, radius)}Q${point(angle + sweep / 2, radius * (1.15 + random() * 0.25))} ${point(angle + sweep, radius)}`,
          width: Math.round(9 + random() * 6),
        });
        angle += (Math.PI * 2) / segments;
      }
    }
  }
  return marks;
}

const coat = buildCoat();

export default function Rosettes({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 760"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      {coat.map((mark, i) => (
        <path key={i} d={mark.d} strokeWidth={mark.width} />
      ))}
    </svg>
  );
}
