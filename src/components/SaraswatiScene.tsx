function petalPath(cx: number, cy: number, angleDeg: number, length: number, width: number): string {
  const rad = (angleDeg * Math.PI) / 180;
  const tipX = cx + length * Math.cos(rad);
  const tipY = cy + length * Math.sin(rad);
  const perpX = Math.cos(rad + Math.PI / 2);
  const perpY = Math.sin(rad + Math.PI / 2);
  const midX = cx + length * 0.55 * Math.cos(rad);
  const midY = cy + length * 0.55 * Math.sin(rad);
  const c1x = midX + perpX * width;
  const c1y = midY + perpY * width;
  const c2x = midX - perpX * width;
  const c2y = midY - perpY * width;
  return `M ${cx} ${cy} Q ${c1x} ${c1y} ${tipX} ${tipY} Q ${c2x} ${c2y} ${cx} ${cy} Z`;
}

export default function SaraswatiScene({ width = 300, height = 220 }: { width?: number; height?: number }) {
  const lotusCx = 150;
  const lotusCy = 178;
  const petalAngles = [-165, -140, -115, -95, -80, -60, -35, -10, 10, -125, -50, -20];

  return (
    <svg viewBox="0 0 300 220" width={width} height={height}>
      <defs>
        <radialGradient id="glow" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#fef3c7" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="petalFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fce7f3" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        <linearGradient id="veenaFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>

      <circle cx={150} cy={80} r={95} fill="url(#glow)" />

      {/* books, bottom left */}
      <g>
        <rect x={30} y={182} width={54} height={12} rx={2} fill="#38bdf8" />
        <rect x={34} y={170} width={50} height={12} rx={2} fill="#f87171" />
        <rect x={30} y={158} width={46} height={12} rx={2} fill="#34d399" />
      </g>

      {/* swan, right side */}
      <g fill="#f8fafc" stroke="#e2e8f0" strokeWidth={0.6}>
        <ellipse cx={228} cy={176} rx={30} ry={16} />
        <path d="M 245 172 C 248 158 240 142 224 138 C 232 146 232 156 228 164 Z" />
        <circle cx={223} cy={139} r={4.2} />
        <path d="M 226 138 L 234 136 L 227 142 Z" fill="#fbbf24" stroke="none" />
        <circle cx={224.5} cy={138} r={0.8} fill="#0f172a" stroke="none" />
      </g>

      {/* veena, diagonal across the middle */}
      <g transform="rotate(-18 150 130)">
        <rect x={100} y={60} width={10} height={95} rx={4} fill="url(#veenaFill)" />
        <ellipse cx={105} cy={158} rx={22} ry={14} fill="url(#veenaFill)" />
        <circle cx={100} cy={55} r={5} fill="#fbbf24" />
        <circle cx={110} cy={52} r={4} fill="#fbbf24" />
        <line x1={101} y1={65} x2={101} y2={150} stroke="#fde68a" strokeWidth={0.8} />
        <line x1={105} y1={64} x2={105} y2={150} stroke="#fde68a" strokeWidth={0.8} />
        <line x1={109} y1={65} x2={109} y2={150} stroke="#fde68a" strokeWidth={0.8} />
      </g>

      {/* lotus, base */}
      <g>
        {petalAngles.map((angle, i) => (
          <path
            key={i}
            d={petalPath(lotusCx, lotusCy, angle, 55, 12)}
            fill="url(#petalFill)"
            opacity={0.95}
          />
        ))}
        <ellipse cx={lotusCx} cy={lotusCy} rx={20} ry={10} fill="#fde68a" />
      </g>

      {/* small floating sparkles */}
      <g fill="#fde68a">
        <circle cx={70} cy={60} r={2} opacity={0.8} />
        <circle cx={200} cy={40} r={1.6} opacity={0.7} />
        <circle cx={95} cy={35} r={1.3} opacity={0.6} />
      </g>
    </svg>
  );
}
