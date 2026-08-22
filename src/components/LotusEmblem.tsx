function petalPath(angleDeg: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const cx = 100 + 55 * Math.cos(rad);
  const cy = 100 + 55 * Math.sin(rad);
  const tipX = 100 + 88 * Math.cos(rad);
  const tipY = 100 + 88 * Math.sin(rad);
  const perpX = Math.cos(rad + Math.PI / 2);
  const perpY = Math.sin(rad + Math.PI / 2);
  const w = 16;
  const c1x = cx + perpX * w;
  const c1y = cy + perpY * w;
  const c2x = cx - perpX * w;
  const c2y = cy - perpY * w;
  return `M 100 100 Q ${c1x} ${c1y} ${tipX} ${tipY} Q ${c2x} ${c2y} 100 100 Z`;
}

export default function LotusEmblem({ size = 140 }: { size?: number }) {
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg viewBox="0 0 200 200" width={size} height={size}>
      <defs>
        <radialGradient id="lotusPetal" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d97706" />
        </radialGradient>
      </defs>
      {petals.map((angle) => (
        <path key={angle} d={petalPath(angle)} fill="url(#lotusPetal)" opacity={0.9} />
      ))}
      <circle cx={100} cy={100} r={34} fill="#0f172a" stroke="#fbbf24" strokeWidth={2} />
      <text
        x={100}
        y={112}
        textAnchor="middle"
        fontSize={34}
        fill="#fbbf24"
        fontFamily="'Noto Sans Devanagari', system-ui, sans-serif"
      >
        ॐ
      </text>
    </svg>
  );
}
