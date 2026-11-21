export default {
  nav: { expertise: 'expertise', work: 'work', experience: 'experience', contact: 'contact' },
  hero: {
    avail: 'Open to freelance projects',
    title: 'Custom business software, built around your rules.',
    sub: 'Backend and full-stack developer on ASP.NET Core. Whatever your business runs on (accounting, jewellery trade, inspections, elections, daily operations), I model how it works and build a system that follows your rules exactly.',
    cta: 'Start a project', work: 'See my work', cv: 'Download CV',
  },
  expertise: {
    title: 'What I do',
    items: [
      { t: 'Backend and APIs', d: 'ASP.NET Core Web APIs with JWT, EF Core or Dapper, and SQL Server. Designed around the business rules, not just CRUD.' },
      { t: 'Your business rules, in code', d: 'Pricing, invoicing, validation, permissions and reports: I work out the rules of your domain with you and implement them exactly. Delivered for accounting, jewellery trade, inspection labs, elections and operations.' },
      { t: 'Admin panels and internal tools', d: 'Role-based Blazor panels with data grids, Excel import and reports that replace spreadsheets and paper.' },
    ],
  },
  work: { title: 'Selected work', all: 'All' },
  dlg: { problem: 'The problem', solution: 'What I built', features: 'Key features', role: 'My role', stack: 'Stack', live: 'Visit the live site', discuss: 'Email me about a similar project', gmail: 'Open in Gmail' },
  experience: {
    title: 'Experience', eduTitle: 'Education',
    items: [
      { y: '2025 – 2026', t: 'Zarvan Software Company', d: 'Backend and full-stack developer. Financial accounting software with ASP.NET Core and Blazor.' },
      { y: '2024', t: 'Crad Programming Group', d: 'Intern, then full-stack developer on ASP.NET Core projects.' },
      { y: '2023', t: 'Pars Tech and the PyDeploy course', d: 'Python instructor (AI and web backend) and full-stack developer on the Toos Institute freelance team.' },
    ],
    edu: [
      { y: '2025 – now', t: 'M.Sc. in Software Engineering', d: 'In progress.' },
      { y: '2021 – 2025', t: 'B.Sc. in Software Engineering', d: '' },
    ],
  },
  contact: { title: 'Have a project in mind?', text: 'Tell me what the system should do and who will use it.', copy: 'Copy email', copied: 'Copied', steps: ['You describe the problem and who will use the system.', 'I work out your rules and propose a scope and timeline.', 'I build in working increments you can review.', 'Delivery and handover.'] },
  dialog: { title: 'Dialog test', message: '', hint: '', ok: 'OK' },
  mail: {
    subject: 'Project inquiry',
    subjectP: 'Project inquiry: {p}',
    body: 'Hi Sina,\n\nI would like to discuss a project.\n\nWhat the system should do:\n\nWho will use it:\n\nTimeline and budget (if known):\n\nBest way to reach me:\n',
    bodyP: 'Hi Sina,\n\nI saw {p} on your portfolio and would like to discuss a similar project.\n\nWhat the system should do:\n\nWho will use it:\n\nTimeline and budget (if known):\n\nBest way to reach me:\n',
  },
}
