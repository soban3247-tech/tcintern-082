// Single source of truth for all portfolio content.
// Components receive this data as props from App.jsx — nothing below
// should be hardcoded inside a component.

const data = {
  navbar: {
    brandPrefix: 'malik',
    brandSuffix: '@082',
    brandCursor: ':~$',
    links: [
      { href: '#home', label: 'Home' },
      { href: '#about', label: 'About' },
      { href: '#skills', label: 'Skills' },
      { href: '#projects', label: 'Projects' },
    ],
    ctaLabel: 'Contact',
    ctaHref: '#contact',
  },

  hero: {
    eyebrow: '$ whoami',
    name: 'Malik Soban Rabbani',
    title: 'Computer Science Student · 7th Semester',
    description:
      'I study Computer Science at COMSATS University Islamabad, Lahore Campus. I enjoy building practical applications and learning how thoughtful design and careful problem solving can make software more useful.',
    primaryCta: { label: 'View Projects', href: '#projects' },
    secondaryCta: { label: 'Get in Touch', href: '#contact' },
    terminal: {
      filename: 'status.sh',
      lines: [
        { command: 'whoami', output: '> Malik Soban Rabbani — FA23-BCS-082' },
        { command: 'focus --list', output: '> web development · Python · cybersecurity' },
        { command: 'status', output: '> 7th semester · Lahore', highlight: true },
      ],
    },
  },

  about: {
    eyebrow: '01 — About',
    title: 'About Me',
    paragraphs: [
      "I'm a seventh-semester Computer Science student at COMSATS University Islamabad, Lahore Campus. I enjoy building practical software and working through problems methodically, from a responsive interface to the logic behind an application.",
      "I'm continuing to develop my skills in Python, web technologies, and secure software practices. Projects help me turn what I learn into applications that are clear, useful, and easier to improve over time.",
    ],
    profileLabel: 'Profile',
    stats: [
      { label: 'degree', value: 'BS Computer Science' },
      { label: 'focus', value: 'Web Dev & Cybersecurity' },
      { label: 'semester', value: '7th' },
      { label: 'city', value: 'Lahore' },
      { label: 'roll no', value: 'FA23-BCS-082' },
    ],
  },

  skills: {
    eyebrow: '02 — Skills',
    title: 'What I Work With',
    description:
      'A working toolkit built through coursework and practical projects.',
    items: [
      {
        tag: 'LANG',
        title: 'Python',
        description: 'Building problem-solving applications and encryption-based projects.',
      },
      {
        tag: 'WEB',
        title: 'HTML5',
        description: 'Writing semantic, accessible markup as the base of every page.',
      },
      {
        tag: 'WEB',
        title: 'CSS / Tailwind',
        description: 'Building modern, responsive layouts with utility-first styling.',
      },
      {
        tag: 'SEC',
        title: 'Cybersecurity Fundamentals',
        description: 'Coursework and projects in cryptography and secure data handling.',
      },
      {
        tag: 'TOOL',
        title: 'Git & GitHub',
        description: 'Managing versions and collaborating on software projects.',
      },
      {
        tag: 'CORE',
        title: 'Problem Solving',
        description: 'Breaking down requirements and designing logical solutions.',
      },
    ],
  },

  projects: {
    eyebrow: '03 — Projects',
    title: 'Selected Projects',
    description: 'A selection of projects across software, data, and design.',
    items: [
      {
        title: 'Student Marks Encryption System',
        description:
          'A Python application that encrypts student marks using the Vigenère Cipher. The correct key is required to decrypt and access the stored data.',
        tags: ['Python', 'Cryptography'],
      },
      {
        title: 'SplitWise Calculator',
        description:
          'A simple calculator that splits shared expenses among a group and works out exactly what each person owes.',
        tags: ['JavaScript', 'Node.js'],
      },
      {
        title: 'Personal Portfolio Website',
        description:
          'This site — a responsive portfolio built with React and Tailwind CSS to showcase skills, projects, and contact information.',
        tags: ['React', 'Tailwind CSS'],
      },
      {
        date: '04/2026 – 05/2026',
        title: 'Smart Video Pause',
        description:
          'A computer vision system that pauses and resumes video playback based on user presence and attention, using real-time face detection and basic gaze tracking.',
        tags: ['Python', 'OpenCV', 'Computer Vision'],
      },
      {
        date: '10/2025 – 12/2025',
        title: 'Bike Buyer Prediction Model',
        description:
          'A machine learning model that predicts customer likelihood of purchasing a bike from a structured dataset, using preprocessing and evaluation techniques for accuracy.',
        tags: ['Python', 'Machine Learning', 'Data Analysis'],
      },
      {
        date: '11/2025 – 12/2025',
        title: 'AI Habit Tracker',
        description:
          'A Flutter habit-tracking app with AI-generated habit suggestions, manual goal setting, Firebase auth with role-based access, and weather-aware recommendations.',
        tags: ['Flutter', 'Firebase', 'AI Integration'],
      },
      {
        date: '09/2025 – 10/2025',
        title: 'E-Commerce Clothing App',
        description:
          'A clothing store app with cart functionality, user data handling, and a smooth checkout flow, secured with Firebase authentication and role-based access.',
        tags: ['Flutter', 'Firebase', 'Mobile'],
      },
      {
        date: '11/2025 – 12/2025',
        title: 'Food Delivery System',
        description:
          'A full-stack food delivery platform with role-based access for customers, restaurants, and riders, real-time order handling, and automatic revenue updates.',
        tags: ['Next.js', 'MongoDB', 'Full Stack'],
      },
    ],
  },

  contact: {
    eyebrow: '04 — Contact',
    title: "Let's Talk",
    description:
      'For questions or collaboration, you can reach me through the links below.',
    info: [
      { label: 'email', href: 'mailto:soban3247@gmail.com', text: 'soban3247@gmail.com' },
      { label: 'phone', href: 'tel:+923207155956', text: '0320 7155956' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/soban3247', text: 'linkedin.com/in/soban3247' },
      { label: 'GitHub', href: 'https://github.com/soban3247-tech', text: 'github.com/soban3247-tech' },
      { label: 'roll no', text: 'FA23-BCS-082' },
    ],
  },

  footer: {
    copyright: '© 2026 Malik Soban Rabbani',
    links: [
      { label: 'Email', href: 'mailto:soban3247@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/soban3247-tech', external: true },
      { label: 'Back to top ↑', href: '#home' },
    ],
  },
};

export default data;
