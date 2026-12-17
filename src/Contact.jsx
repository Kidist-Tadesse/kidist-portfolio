import { useState } from 'react';
import { siGithub, siTelegram } from 'simple-icons';
import { profile, collaborations } from './data.js';

// LinkedIn's logo is not part of the icon package.
const linkedin = 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3zM9.5 9.75h3.8v1.55c.6-1 1.9-1.85 3.7-1.85 3.3 0 4.5 2.05 4.5 5.4V21h-4v-5.6c0-1.6-.45-2.6-1.75-2.6-1.5 0-2.25 1.05-2.25 2.75V21h-4z';

const socials = [
  ['Telegram', profile.telegram, siTelegram.path],
  ['LinkedIn', profile.linkedin, linkedin],
  ['GitHub', profile.github, siGithub.path],
].filter(([, href]) => href);

const line = {
  phone: 'M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200Z',
  mail: 'M3.500 5.500h17v13h-17zM4 6.500l8 6 8-6',
  place: 'M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z',
};

function Badge({ d }) {
  return (
    <span className="badge">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function Contact() {
  const [topic, setTopic] = useState(collaborations[0].topic);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const { hint } = collaborations.find((c) => c.topic === topic);

  // The message is sent from the visitor's own email, so no server is needed.
  function send(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`${topic}: message from ${name.trim()}`);
    const body = encodeURIComponent(`Hello Kidist,\n\n${message.trim()}\n\n${name.trim()}`);
    if (e.nativeEvent.submitter?.value === 'gmail') {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}&su=${subject}&body=${body}`, '_blank', 'noopener');
      setStatus('Gmail opened in a new tab. Press Send there to finish.');
    } else {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('Your email app should open. Press Send there to finish.');
    }
  }

  return (
    <footer className="section" id="contact">
      <h2>Contact</h2>
      <div className="contact">
        <div>
          <h3>Let’s work together</h3>
          <p>I am open to collaboration on Odoo, web and AI projects. Tell me what you have in mind.</p>
          <ul className="reach">
            <li><Badge d={line.phone} /><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
            <li><Badge d={line.mail} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Badge d={line.place} /><span>{profile.location}</span></li>
          </ul>
        </div>

        <form className="glass" onSubmit={send}>
          <label htmlFor="contact-topic">About</label>
          <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
            {collaborations.map((c) => <option key={c.topic}>{c.topic}</option>)}
          </select>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" autoComplete="name" required pattern=".*\S.*" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" rows="4" required placeholder={hint} value={message} onChange={(e) => setMessage(e.target.value)} />
          <div className="actions">
            <button className="button primary" type="submit" value="app">Send message</button>
            <button className="button" type="submit" value="gmail">Use Gmail</button>
          </div>
          <p className="status" role="status">{status}</p>
        </form>
      </div>

      <div className="bottom">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <div>
          {socials.map(([label, href, d]) => (
            <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d={d} fill="currentColor" /></svg>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
