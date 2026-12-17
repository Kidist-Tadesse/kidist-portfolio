import {
  profile, about, facts, featured, jobs, education,
} from './data.js';
import Skills from './Skills.jsx';
import Picture from './Pictures.jsx';
import Certificates from './Certificates.jsx';
import Contact from './Contact.jsx';
import { tilt, untilt } from './tilt.js';

const nav = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Work', '#work'],
  ['Contact', '#contact'],
];

function Hero() {
  return (
    <header className="hero" id="top">
      <nav aria-label="Main">
        <a className="brand" href="#top">{profile.name}</a>
        {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
      <div className="hero-text">
        <h1>Hi, I’m {profile.firstName}</h1>
        <p className="role">{profile.role}</p>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <a className="button primary" href="#contact">Contact</a>
          <a className="button" href={profile.cv} download>Download CV</a>
        </div>
      </div>
      <img src="/kidist-cutout.webp" width="549" height="596" alt="Kidist Tadesse in a graduation cap and gown" />
    </header>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <h2>About</h2>
      {about.map((p) => <p key={p}>{p}</p>)}
      <dl className="facts">
        {facts.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <Skills />
    </section>
  );
}

function Work() {
  return (
    <section className="section" id="work">
      <h2>Recent Work</h2>
      <div className="work">
        {featured.map((p) => (
          <a
            key={p.client}
            className="card"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.title} for ${p.client}, on LinkedIn`}
            onPointerMove={tilt}
            onPointerLeave={untilt}
          >
            <Picture name={p.picture} />
            <span className="card-title">
              <span>{p.client}<small>{p.title}</small></span>
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </a>
        ))}
      </div>
      <a className="button primary more" href={profile.linkedin} target="_blank" rel="noreferrer">See more on LinkedIn</a>
    </section>
  );
}

function Experience() {
  const rows = [
    ...jobs.map((j) => [j.role, j.company, j.dates]),
    ...education.map((e) => [e.degree, e.school, e.dates]),
  ];
  return (
    <section className="section" id="experience">
      <h2>Experience</h2>
      <ol className="timeline">
        {rows.map(([title, place, dates]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{place}</p>
            <p className="dates">{dates}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <main>
        <About />
        <Work />
        <Experience />
        <Certificates />
      </main>
      <Contact />
    </>
  );
}
