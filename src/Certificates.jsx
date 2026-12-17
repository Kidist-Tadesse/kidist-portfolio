import { certificates } from './data.js';

const icons = {
  chart: 'M4 20V11M10 20V4M16 20v-7M21 20H2',
  phone: 'M7 2.5h10v19H7zM11 18.500h2',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14',
  network: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  computer: 'M3 4h18v12H3zM8 20.500h8M12 16v4.500',
  medal: 'M12 3l2.700 5.600 6.100.800-4.500 4.200 1.100 6.100L12 16.700l-5.400 3 1.100-6.100L3.200 9.400l6.100-.800z',
};

// The wavy edge of the seal: 16 soft points around a circle.
const edge = Array.from({ length: 64 }, (_, i) => {
  const angle = (i / 64) * Math.PI * 2;
  const r = 47 + 3 * Math.cos(angle * 16);
  return `${(52 + r * Math.cos(angle)).toFixed(1)} ${(52 + r * Math.sin(angle)).toFixed(1)}`;
}).join('L');

function Seal({ icon }) {
  return (
    <div className="seal" aria-hidden="true">
      <svg viewBox="0 0 104 124">
        <path d="M32 82 22 122l16-8 12 10 4-34zM72 82l10 40-16-8-12 10-4-34z" fill="#8d1d92" />
        <path d={`M${edge}Z`} fill="url(#seal)" />
        <circle cx="52" cy="52" r="36" fill="#1b0d45" stroke="#fff" strokeOpacity="0.45" />
        <path d={icons[icon]} transform="translate(34 34) scale(1.5)" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function Certificates() {
  return (
    <section className="section" id="certificates">
      <h2>Certificates</h2>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <linearGradient id="seal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#62ecee" />
          <stop offset="0.5" stopColor="#7a6ee0" />
          <stop offset="1" stopColor="#e03fd2" />
        </linearGradient>
      </svg>
      <ul className="certificates">
        {certificates.map((c) => {
          const body = (
            <>
              <Seal icon={c.icon} />
              <h3>{c.name}</h3>
              {c.date && <p>{c.date}</p>}
              {c.url && <span className="view">View certificate</span>}
            </>
          );
          return (
            <li key={c.name}>
              {c.url
                ? <a className="certificate" href={c.url} target="_blank" rel="noreferrer">{body}</a>
                : <div className="certificate">{body}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
