// The picture on each project card.

const code = [
  ['kw', 'class'], ' PurchaseRequest(models.Model):\n    _name = ', ['str', '"purchase.request"'], '\n\n    ',
  ['kw', 'def'], ' action_approve(', ['name', 'self'], '):\n        ', ['name', 'self'], '.ensure_one()\n        ',
  ['kw', 'if'], ' ', ['name', 'self'], '.total > LIMIT:\n            ', ['name', 'self'], '.state = ', ['str', '"finance"'],
  '\n        ', ['kw', 'else'], ':\n            ', ['name', 'self'], '.state = ', ['str', '"approved"'],
];

const shapes = {
  Inventory: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  Sales: 'M4 19V5M4 19h16M8 15l4-5 3 3 5-7',
  Purchase: 'M3 4h2l2.4 11h10.2L20 7H6M9 20h.01M17 20h.01',
  'Time off': 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4',
  HR: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6',
  Reports: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7M14 3v5h5',
};

const Shape = ({ d }) => (
  <svg viewBox="0 0 24 24"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function Picture({ name }) {
  if (name === 'code') {
    return (
      <pre className="picture code-picture" aria-hidden="true">
        {code.map((part, i) => (typeof part === 'string' ? part : <span key={i} className={part[0]}>{part[1]}</span>))}
      </pre>
    );
  }
  if (name === 'apps') {
    return (
      <div className="picture apps-picture" aria-hidden="true">
        {Object.entries(shapes).map(([label, d]) => <span key={label}><Shape d={d} />{label}</span>)}
      </div>
    );
  }
  if (name === 'dashboard') {
    return (
      <div className="picture drawing" aria-hidden="true">
        <svg viewBox="0 0 520 380" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="dash-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#123a63" /><stop offset="1" stopColor="#5a1486" /></linearGradient>
            <linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#62ecee" /><stop offset="1" stopColor="#5a5fd8" /></linearGradient>
          </defs>
          <rect width="520" height="380" fill="url(#dash-bg)" />
          <g transform="translate(70 44)">
            <rect width="380" height="250" rx="16" fill="#140735" stroke="#fff" strokeOpacity="0.25" />
            <path d="M0 16A16 16 0 0 1 16 0h348a16 16 0 0 1 16 16v20H0z" fill="#2c1a66" />
            <g fill="#b9a6ee"><circle cx="20" cy="18" r="5" /><circle cx="38" cy="18" r="5" /><circle cx="56" cy="18" r="5" /></g>
            <rect x="20" y="56" width="210" height="130" rx="10" fill="#23124f" />
            {[38, 62, 50, 84, 72, 104].map((h, i) => <rect key={i} x={36 + i * 31} y={176 - h} width="19" height={h} rx="4" fill="url(#bar)" />)}
            <rect x="246" y="56" width="114" height="130" rx="10" fill="#23124f" />
            <circle cx="303" cy="121" r="36" fill="none" stroke="#4b379a" strokeWidth="15" />
            <path d="M303 85a36 36 0 1 1-34 48" fill="none" stroke="#e04fd4" strokeWidth="15" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    );
  }
  // Savings: stacks of coins beside a shield with a health cross.
  return (
    <div className="picture drawing" aria-hidden="true">
      <svg viewBox="0 0 520 380" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="save-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2a1166" /><stop offset="1" stopColor="#8a1690" /></linearGradient>
          <linearGradient id="coin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#e89a3c" /></linearGradient>
          <linearGradient id="shield" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#62ecee" /><stop offset="1" stopColor="#4c62d6" /></linearGradient>
        </defs>
        <rect width="520" height="380" fill="url(#save-bg)" />
        <circle cx="350" cy="150" r="150" fill="#e04fd4" opacity="0.18" />
        <path d="M0 270h520v110H0z" fill="#12072c" opacity="0.6" />
        {[[70, 3], [138, 5], [206, 8]].map(([x, n]) => (
          <g key={x}>
            {Array.from({ length: n }, (_, i) => (
              <g key={i} transform={`translate(${x} ${268 - i * 21})`}>
                <path d="M-30 0v14a30 10 0 0 0 60 0V0z" fill="#b8692a" />
                <ellipse rx="30" ry="10" fill="url(#coin)" />
                <ellipse rx="19" ry="5.500" fill="none" stroke="#b8692a" strokeWidth="2" />
              </g>
            ))}
          </g>
        ))}
        <path d="M362 62l84 28v66c0 56-36 98-84 120-48-22-84-64-84-120V90z" fill="url(#shield)" />
        <path d="M362 62l84 28v66c0 56-36 98-84 120z" fill="#1d1250" opacity="0.22" />
        <path d="M346 116h32v34h34v32h-34v34h-32v-34h-34v-32h34z" fill="#fff" />
      </svg>
    </div>
  );
}
