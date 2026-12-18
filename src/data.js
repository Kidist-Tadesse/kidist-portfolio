// All of the site's content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Kidist Tadesse',
  role: 'Senior Odoo Developer',
  firstName: 'Kidist',
  intro: 'I build Odoo ERP systems and web applications that make daily business work simpler, from the first requirement to deployment.',
  email: 'kidisttadesse11@gmail.com',
  phone: '+251 954 945 066',
  location: 'Addis Ababa, Ethiopia',
  telegram: 'https://t.me/Kidist_Tadesse',
  // LinkedIn opens from the Recent Work cards and the footer. Replace it with your
  // own profile address (linkedin.com/in/your-name): /feed/ shows visitors their own feed.
  linkedin: 'https://www.linkedin.com/feed/',
  github: '',
  cv: '/Kidist_Tadesse_CV.pdf',
};

export const about = [
  'I am a Senior Odoo Developer and Software Engineer at Droga Consulting in Addis Ababa. I customize and implement Odoo ERP for companies: modules, workflows, reports, integrations, data migration and deployment.',
  'I also build web applications and REST APIs with Python, React, Node.js and Laravel, and I support the people who use them. My Master\u2019s thesis at Addis Ababa University used machine learning to protect children from harmful content.',
];

export const facts = [
  ['2+ years', 'Professional experience'],
  ['3 companies', 'Odoo ERP projects'],
  ['MSc', 'Computer Science'],
];

// "picture" chooses the drawing in Pictures.jsx.
export const featured = [
  { title: 'Microfinance System', client: 'Droga Health SACCO', picture: 'savings' },
  { title: 'Odoo ERP', client: 'Hagbes PLC', picture: 'apps' },
  { title: 'Odoo ERP', client: 'Bokolu', picture: 'code' },
  { title: 'Odoo ERP', client: 'Droga', picture: 'dashboard' },
];

export const jobs = [
  {
    role: 'Senior Odoo Developer',
    company: 'Droga Consulting PLC',
    dates: 'Sep 2026 to present',
  },
  {
    role: 'Software Engineer',
    company: 'Hagbes PLC',
    dates: 'Mar 2024 to Sep 2026',
  },
  {
    role: 'Secretary and IT Support',
    company: 'School of Tomorrow',
    dates: 'Oct 2023 to Mar 2024',
  },
  { role: 'Part-time Teacher', company: 'Admas University College', dates: '2023' },
];

export const education = [
  {
    degree: 'MSc in Computer Science',
    detail: 'Data and Web Engineering',
    school: 'Addis Ababa University',
    dates: '2023 to 2026',
    gpa: '3.6',
  },
  {
    degree: 'BSc in Computer Science',
    detail: 'Graduated with honors',
    school: 'Dilla University',
    dates: '2019 to 2022',
    gpa: '3.7',
  },
];

// "icon" chooses the drawing in Certificates.jsx.
export const certificates = [
  {
    name: 'Data Analyst Fundamentals',
    date: '2024',
    icon: 'chart',
    url: 'https://www.udacity.com/certificate/e/09848218-8d18-11ef-adb5-a344ce58d382',
  },
  { name: 'Android Developer Fundamentals', date: '2024', icon: 'phone' },
  { name: 'Programming Fundamentals', date: '2024', icon: 'code' },
  { name: 'CCNA Routing and Switching', date: '2021 to 2022', icon: 'network' },
  { name: 'Computer Maintenance and Networking', icon: 'computer' },
  { name: 'COC Level 1 to 4', icon: 'medal' },
];

// Choices in the contact form. The hint is shown inside the empty message box.
export const collaborations = [
  { topic: 'Odoo project', hint: 'Which processes do you want Odoo to handle?' },
  { topic: 'Web application', hint: 'What should the application do, and who will use it?' },
  { topic: 'AI or research', hint: 'What is the research question or problem?' },
  { topic: 'Job offer', hint: 'Tell me about the role and the team.' },
  { topic: 'Something else', hint: 'What would you like to talk about?' },
];
