import {
  siOdoo, siPython, siJavascript, siTypescript, siReact, siNodedotjs,
  siLaravel, siPostgresql, siMongodb, siTensorflow, siDocker, siGit,
} from 'simple-icons';

const rows = [
  [siOdoo, siPython, siReact, siNodedotjs, siJavascript, siTypescript, siLaravel],
  [siPostgresql, siMongodb, siTensorflow, siDocker, siGit],
];

// Official brand colours, lightened where they would be too dark on this background.
const lighter = { Odoo: '#c08ab4', PostgreSQL: '#7f9dff', Python: '#6fb1e8', TypeScript: '#5ea3f0' };

// Small logos that travel around the rings. Each ring is an ellipse: width, height, seconds.
const rings = [
  { rx: 225, ry: 82, time: 26, logos: [siPython, siReact] },
  { rx: 305, ry: 108, time: 38, logos: [siOdoo, siPostgresql, siDocker] },
  { rx: 385, ry: 134, time: 52, logos: [siNodedotjs, siLaravel, siGit, siTensorflow] },
];

const ellipse = (rx, ry) => `M${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0`;

export default function Skills() {
  return (
    <div className="skills">
      {rows.map((row, i) => (
        <ul key={i} aria-label={i === 0 ? 'Main skills' : 'Data and tools'}>
          {row.map((icon) => (
            <li key={icon.slug}>
              <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
                <path d={icon.path} fill={lighter[icon.title] ?? `#${icon.hex}`} />
              </svg>
              <span>{icon.title}</span>
            </li>
          ))}
        </ul>
      ))}

      <svg className="orbit" viewBox="-420 -240 840 420" aria-hidden="true">
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#2b7f9c" stopOpacity="0.75" />
            <stop offset="0.5" stopColor="#4a2a8c" stopOpacity="0.4" />
            <stop offset="1" stopColor="#4a2a8c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ball" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f8fa3" />
            <stop offset="1" stopColor="#a3169b" />
          </linearGradient>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b98cff" stopOpacity="0" />
            <stop offset="1" stopColor="#b98cff" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        {[-150, -90, -32, 32, 90, 150].map((x) => (
          <path key={x} d={`M${x} -240C${x * 0.5} -180 ${x * 0.2} -140 ${x * 0.12} -78`} fill="none" stroke="url(#beam)" strokeWidth="1.5" />
        ))}
        <ellipse rx="260" ry="130" fill="url(#glow)" />
        {rings.map((ring) => (
          <path key={ring.rx} d={ellipse(ring.rx, ring.ry)} fill="none" stroke="#9b4bd6" strokeOpacity="0.6" strokeWidth="1.5" />
        ))}
        <circle r="82" fill="url(#ball)" />
        <path d="M-22 -34V34M26 -34 -20 6M-4 -8 28 34" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        {rings.map((ring) => ring.logos.map((icon, i) => (
          <g
            key={`${ring.rx}-${icon.slug}`}
            className="moon"
            style={{
              offsetPath: `path("${ellipse(ring.rx, ring.ry)}")`,
              animationDuration: `${ring.time}s`,
              animationDelay: `${-(ring.time * i) / ring.logos.length - 3}s`,
              offsetDistance: `${(i * 100) / ring.logos.length + 12}%`,
            }}
          >
            <circle r="17" fill="#1c0b3b" stroke="#9b4bd6" strokeOpacity="0.7" />
            <path d={icon.path} transform="translate(-9 -9) scale(0.75)" fill="#d9c8ff" />
          </g>
        )))}
      </svg>
    </div>
  );
}
