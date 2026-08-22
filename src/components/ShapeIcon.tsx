import type { ShapeSpec } from '../types';

function polygonPoints(sides: number, rotationDeg: number, radius: number): string {
  const points: string[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2 + (rotationDeg * Math.PI) / 180;
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle);
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(' ');
}

function starPoints(rotationDeg: number, radius: number): string {
  const points: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.45;
    const angle = (Math.PI * 2 * i) / 10 - Math.PI / 2 + (rotationDeg * Math.PI) / 180;
    points.push(`${(50 + r * Math.cos(angle)).toFixed(2)},${(50 + r * Math.sin(angle)).toFixed(2)}`);
  }
  return points.join(' ');
}

interface Props {
  spec: ShapeSpec;
  size?: number;
}

export default function ShapeIcon({ spec, size = 64 }: Props) {
  const { shape, fill, rotation = 0, size: scale = 1 } = spec;
  const radius = 40 * scale;

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className="shrink-0">
      {shape === 'circle' && <circle cx={50} cy={50} r={radius} fill={fill} />}
      {shape === 'square' && <polygon points={polygonPoints(4, rotation + 45, radius)} fill={fill} />}
      {shape === 'triangle' && <polygon points={polygonPoints(3, rotation, radius)} fill={fill} />}
      {shape === 'pentagon' && <polygon points={polygonPoints(5, rotation, radius)} fill={fill} />}
      {shape === 'hexagon' && <polygon points={polygonPoints(6, rotation, radius)} fill={fill} />}
      {shape === 'star' && <polygon points={starPoints(rotation, radius)} fill={fill} />}
    </svg>
  );
}
