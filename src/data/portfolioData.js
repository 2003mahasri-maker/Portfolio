/**
 * Central editable data file for S. Mahalakshmi's Portfolio.
 *
 * Update any field below and the UI will reflect the changes automatically.
 * Fields left blank ("") are safely hidden or displayed as non-broken states
 * so there are no dead links or fabricated details.
 */

export const portfolioData = {
  personal: {
    brandMark: 'ML',
    name: 'S. Mahalakshmi',
    shortName: 'Mahalakshmi',
    greeting: "Hi, I'm",
    role: 'MERN Stack Developer',
    roles: [
      'MERN Stack Developer',
      'Full-Stack Web Developer',
      'React.js Frontend Developer',
    ],
    bio: 'I am an enthusiastic MERN Stack Developer passionate about creating modern, responsive and user-friendly web applications.',
    availability: 'Open to Software Developer & MERN Opportunities',
    profileImage: '/profile.png',
    resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
    resumeFileName: 'S_Mahalakshmi_Resume.pdf',
    location: 'Karaikudi, Tamil Nadu, India',
    email: '2003mahasri@gmail.com',
    phone: '9445731009',
    // Add your real GitHub profile URL below when ready:
    github: '', // Example: 'https://github.com/your-username'
  },

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    heading: 'Building thoughtful full-stack web experiences.',
    paragraphs: [
      'Seeking a position in the field of Computer Science where I can utilize my skills to further work towards personal and professional development and contribute towards the prosperity of the organization.',
      'I am an enthusiastic MERN Stack Developer completing my M.Sc in Information Technology at Alagappa University, with hands-on experience building full-stack web applications—from hotel booking systems and fashion e-commerce storefronts to authenticated note managers and student record systems.',
    ],
    highlights: [
      {
        title: 'Development Interests',
        icon: 'Code2',
        description:
          'Responsive React.js interfaces, RESTful API architecture, authentication workflows, and maintainable full-stack MERN applications.',
      },
      {
        title: 'Learning Journey',
        icon: 'TrendingUp',
        description:
          'Progressing from HTML, CSS, and JavaScript fundamentals through practical internships and end-to-end MERN stack project builds.',
      },
      {
        title: 'Current Focus',
        icon: 'Target',
        description:
          'Strengthening clean component design, server-side validation, database modeling, and deployment-ready frontend engineering practices.',
      },
    ],
    // Verified from uploaded resume & existing portfolio HTML
    experience: [
      {
        organization: 'Winzone Softech',
        role: 'Digital Marketing Intern',
        period: 'Dec 2026 – Mar 2027',
        summary:
          'Designed creative posters using Canva for social media campaigns, created engaging audience-focused content, and edited reels to improve social media engagement.',
      },
      {
        organization: 'Winzone Softech',
        role: 'Full Stack Development Intern',
        period: 'Nov 2025 – Feb 2026',
        summary:
          'Developed responsive websites using HTML, CSS, JavaScript, and jQuery, gaining hands-on experience in front-end design and web development.',
      },
      {
        organization: 'Frutrik Technologies',
        role: 'Web Developer',
        period: 'Nov 2024 – Jan 2025',
        summary:
          'Developed responsive websites using HTML, CSS, JavaScript, and jQuery.',
      },
    ],
    softSkills: [
      'Teamwork',
      'Time Management',
      'Leadership',
      'Effective Communication',
      'Critical Thinking',
    ],
    languages: ['Tamil', 'English'],
  },

  skillGroups: [
    {
      category: 'Frontend',
      icon: 'Layout',
      skills: [
        { name: 'HTML', icon: 'FileCode2' },
        { name: 'CSS', icon: 'Palette' },
        { name: 'JavaScript', icon: 'Braces' },
        { name: 'React.js', icon: 'Atom' },
      ],
    },
    {
      category: 'Backend',
      icon: 'Server',
      skills: [
        { name: 'Node.js', icon: 'Hexagon' },
        { name: 'Express.js', icon: 'Workflow' },
      ],
    },
    {
      category: 'Database',
      icon: 'Database',
      skills: [{ name: 'MongoDB', icon: 'Layers' }],
    },
    {
      category: 'Programming',
      icon: 'Terminal',
      skills: [{ name: 'Python', icon: 'Code' }],
    },
    {
      category: 'Tools',
      icon: 'Wrench',
      skills: [
        { name: 'Git', icon: 'GitBranch' },
        { name: 'GitHub', icon: 'Github' },
      ],
    },
  ],

  projects: [
    {
      id: 'hotel-booking',
      title: 'MAHALAKSHMI Hotel Booking System',
      category: 'Full-Stack MERN Application',
      icon: 'Building2',
      screenshot: '', // Example: '/projects/hotel-booking.png'
      screenshotAlt: 'MAHALAKSHMI Hotel Booking System screenshot',
      description:
        'A luxury hotel booking platform featuring room availability search, server-side overlap checks, price calculation, JWT authentication, customer booking management, and admin-protected room CRUD.',
      highlights: [
        'Availability search & overlap prevention',
        'Server-side price calculation',
        'JWT auth & admin room CRUD',
      ],
      technologies: [
        'React.js',
        'Vite',
        'Node.js',
        'Express.js',
        'MongoDB',
        'JWT',
      ],
      githubUrl: '', // Add real repository URL when available
      liveUrl: '', // Add real live demo URL when available
    },
    {
      id: 'fashion-ecommerce',
      title: 'MAHALAKSHMI Fashion E-commerce',
      category: 'MERN Storefront & Admin',
      icon: 'ShoppingBag',
      screenshot: '', // Example: '/projects/fashion-ecommerce.png'
      screenshotAlt: 'MAHALAKSHMI Fashion E-commerce screenshot',
      description:
        'An editorial luxury fashion storefront across Women, Men, Kids, and Accessories collections with multi-facet search and filtering, persistent shopping bags, stock-checked COD checkout, and an admin atelier dashboard.',
      highlights: [
        'Category, price, colour & size filters',
        'Persistent bag & order tracking',
        'Role-protected admin dashboard',
      ],
      technologies: [
        'React.js',
        'Vite',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Tailwind CSS',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'secure-notes',
      title: 'SecureNotes',
      category: 'Authenticated Web App',
      icon: 'ShieldCheck',
      screenshot: '', // Example: '/projects/secure-notes.png'
      screenshotAlt: 'SecureNotes application screenshot',
      description:
        'A personal notes application supporting account registration and login, bcryptjs password hashing, JWT-protected API routes, user-scoped notes CRUD, and instant search by title or content.',
      highlights: [
        'JWT auth & bcrypt password hashing',
        'User-scoped protected notes CRUD',
        'Search by title or content',
      ],
      technologies: [
        'React.js',
        'Express.js',
        'MongoDB',
        'JWT',
        'bcryptjs',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'student-management',
      title: 'Student Management System',
      category: 'CRUD Dashboard Application',
      icon: 'GraduationCap',
      screenshot: '', // Example: '/projects/student-management.png'
      screenshotAlt: 'Student Management System screenshot',
      description:
        'A full-stack student record management system enabling administrators to list, create, update, and delete student profiles through a clean React interface connected to an Express and MongoDB REST API.',
      highlights: [
        'Complete RESTful CRUD workflow',
        'MongoDB persistent record storage',
        'Responsive React management UI',
      ],
      technologies: ['React.js', 'Express.js', 'MongoDB', 'REST API'],
      githubUrl: '',
      liveUrl: '',
    },
  ],

  // Verified education entries from uploaded resume & existing portfolio HTML
  education: [
    {
      level: 'Postgraduate',
      degree: 'Master of Science (M.Sc) in Information Technology',
      institution: 'Alagappa University',
      period: '2024 – 2026',
      detail: 'GPA: 75% · Karaikudi, Tamil Nadu',
    },
    {
      level: 'Undergraduate',
      degree: 'Bachelor of Computer Science',
      institution: 'Dr. Umayal Ramanathan College for Women',
      period: '2021 – 2024',
      detail: 'GPA: 77% · Karaikudi, Tamil Nadu',
    },
    {
      level: '12th Grade',
      degree: 'Higher Secondary Certificate',
      institution: 'Karaikudi Maharishi Vidya Mandir',
      period: '2021',
      detail: 'Percentage: 85.6%',
    },
    {
      level: '10th Grade',
      degree: 'Secondary School Leaving Certificate',
      institution: 'Ramanathan Chettiar Municipal High School',
      period: '2019',
      detail: 'Percentage: 78%',
    },
  ],

  /**
   * Verified certifications from uploaded resume.
   * Add completion dates, issuer names, images, or credential URLs anytime.
   */
  certifications: [
    {
      title: 'Web Designing',
      issuer: 'NSIC',
      date: '',
      summary: 'Certificate in the course for "Web designing" conducted by NSIC.',
      image: '',
      credentialUrl: '',
    },
    {
      title: 'Full Stack Development',
      issuer: '',
      date: '',
      summary: 'Completed certification in Full Stack Development.',
      image: '',
      credentialUrl: '',
    },
    {
      title: 'Digital Marketing',
      issuer: '',
      date: '',
      summary: 'Completed certification in Digital Marketing.',
      image: '',
      credentialUrl: '',
    },
  ],
};
