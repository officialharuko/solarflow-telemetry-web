/**
 * Responsive SVG area chart for recent solar power (Watts) telemetry.
 */
export default function PowerChart({ samples }) {
  const width = 680;
  const height = 220;
  const pad = 24;

  const maxWatts = Math.max(250, ...samples.map((s) => s.watts));
  const points = samples.map((sample, idx) => {
    const x =
      samples.length === 1
        ? width / 2
        : pad + (idx / (samples.length - 1)) * (width - pad * 2);
    const y = height - pad - (sample.watts / maxWatts) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const polyline = points.join(" ");
  const area = `${pad},${height - pad} ${polyline} ${width - pad},${height - pad}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-56 overflow-visible">
      <defs>
        <linearGradient id="solarFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} stroke="#334155" />
      <polygon points={area} fill="url(#solarFill)" />
      <polyline
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
        points={polyline}
      />
    </svg>
  );
}
