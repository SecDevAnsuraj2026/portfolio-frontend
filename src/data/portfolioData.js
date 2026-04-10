const portfolioData = {
  hero: {
    title: 'Ansuraj Raj',
    subtitle: 'Developer & Cybersecurity enthusiast building modern, secure digital experiences.',
    summary:
      'I create polished React applications with a strong focus on usability, performance, and security-first execution.',
    resumeUrl: '/resume.pdf',
  },
  contact: {
    email: 'ansuraj1998rks@gmail.com',
    github: 'https://github.com/ansuraj1998rks',
    linkedin: 'https://www.linkedin.com/in/ansuraj1998rks',
    resumeUrl: '/resume.pdf',
  },
  projects: [
    {
      id: 'project-1',
      title: 'Cyber Portfolio Gateway',
      description:
        'A secure React portfolio interface with an admin control panel for live project updates.',
      techStack: ['React', 'Bootstrap', 'Vite', 'JavaScript'],
      githubUrl: 'https://github.com/ansuraj1998rks/cyber-portfolio-gateway',
      liveUrl: 'https://portfolio.example.com',
      imageUrl:
        'https://placehold.co/900x600/111827/0f766e/png?text=Secure+Portfolio',
      status: 'Featured',
    },
    {
      id: 'project-2',
      title: 'Threat Intelligence Dashboard',
      description:
        'A dashboard for visualizing security telemetry, alerts, and incident readiness.',
      techStack: ['React', 'API', 'Bootstrap'],
      githubUrl: 'https://github.com/ansuraj1998rks/threat-intel-dashboard',
      liveUrl: 'https://security-dashboard.example.com',
      imageUrl:
        'https://placehold.co/900x600/111827/be123c/png?text=Threat+Dashboard',
      status: 'Live',
    },
    {
      id: 'project-3',
      title: 'Secure Notes Vault',
      description:
        'A note-taking application with secure UX patterns and polished interactions.',
      techStack: ['React', 'LocalStorage', 'Bootstrap'],
      githubUrl: 'https://github.com/ansuraj1998rks/secure-notes-vault',
      liveUrl: 'https://notes.example.com',
      imageUrl:
        'https://placehold.co/900x600/111827/4338ca/png?text=Secure+Notes',
      status: 'Prototype',
    },
  ],
  experience: [
    {
      id: 'experience-1',
      role: 'React Frontend Developer Intern',
      organization: 'Nexora Labs',
      location: 'Remote',
      startDate: '2025-06-01',
      endDate: '2025-09-30',
      description:
        'Built secure web modules, component libraries, and responsive interfaces.',
    },
    {
      id: 'experience-2',
      role: 'Cybersecurity Trainee',
      organization: 'SecurePath Academy',
      location: 'Bengaluru, India',
      startDate: '2025-10-01',
      endDate: '2026-02-28',
      description:
        'Completed application security labs and developed secure deployment workflows.',
    },
    {
      id: 'experience-3',
      role: 'Full Stack Contributor',
      organization: 'Open Source Portfolio Kit',
      location: 'Remote',
      startDate: '2026-03-01',
      endDate: null,
      description:
        'Contributed React routes, backend API integrations, and portfolio UI updates.',
    },
  ],
  education: [
    {
      id: 'education-1',
      degree: 'B.Tech Computer Science',
      institution: 'Riverside Institute of Technology',
      year: '2026',
      score: '8.4 CGPA',
    },
    {
      id: 'education-2',
      degree: 'Higher Secondary Education',
      institution: 'Green Valley Public School',
      year: '2022',
      score: '87%',
    },
    {
      id: 'education-3',
      degree: 'Secondary School Certificate',
      institution: 'Green Valley Public School',
      year: '2020',
      score: '91%',
    },
  ],
  skills: [
    { id: 'skill-1', name: 'JavaScript', type: 'language' },
    { id: 'skill-2', name: 'SQL', type: 'language' },
    { id: 'skill-3', name: 'React', type: 'framework' },
    { id: 'skill-4', name: 'Bootstrap', type: 'framework' },
    { id: 'skill-5', name: 'Express.js', type: 'framework' },
    { id: 'skill-6', name: 'PostgreSQL', type: 'tool' },
    { id: 'skill-7', name: 'Git', type: 'tool' },
    { id: 'skill-8', name: 'Axios', type: 'tool' },
    { id: 'skill-9', name: 'Web Security', type: 'tool' },
  ],
}

export default portfolioData
