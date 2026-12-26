export type SkillAccent = 'neon' | 'cyan' | 'sky' | 'amber' | 'violet';

export type ProjectFilterGroup =
  | 'All'
  | 'Web & Apps'
  | 'IoT & Systems'
  | 'Cybersecurity';

export interface SocialLinks {
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  instagramMainUrl: string;
  instagramMainHandle: string;
  instagramAltUrl: string;
  instagramAltHandle: string;
  /** Paste your WhatsApp Business number here, e.g. https://wa.me/91XXXXXXXXXX */
  whatsappUrl: string;
}

export interface EducationHighlight {
  label: string;
  detail: string;
}

export interface FreelanceHighlight {
  title: string;
  description: string;
}

export interface CourseTrack {
  id: string;
  title: string;
  tag: string;
  status: 'Active Focus' | 'Enrolled Track';
  focus: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  accent: SkillAccent;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'All'>;
  summary: string;
  details: string;
  highlights: string[];
  stack: string[];
  wide?: boolean;
  liveUrl?: string;
  liveLabel?: string;
  mirrorUrl?: string;
  mirrorLabel?: string;
  repoUrl?: string;
  repoLabel?: string;
  statusLabel: string;
}

export interface SetupSpec {
  label: string;
  value: string;
}

export const PROFILE = {
  name: 'RJ Roshan Dev',
  handle: 'TK9157',
  nodeLabel: 'roshan-dev',
  promptHost: 'tk9157@trivandrum',
  age: 16,
  roleSummary: '16 | Plus One (+1 / 11th Standard) Computer Science Student',
  location: 'Thiruvananthapuram, Kerala',
  statusBadge: 'Building • Trivandrum, IN',
  timezone: 'Asia/Kolkata',
  tagline:
    'Ethical Hacker | CTF Player | Full-Stack & IoT Builder | Multi-Cam Event Streamer',
  bio: '16-year-old Plus One (+1) Computer Science student at GMHSS Thycaud, cybersecurity learner, CTF player, full-stack & IoT builder, and multi-cam event live streamer.',
  availability:
    'Open to collaborations on web & app builds, graphic poster design, and multi-cam live broadcasts.',
  terminalVersion: 'TK9157 OS v2.1',
  easterEggFlag: 'TK9157{welcome_to_my_portfolio}',
};

export const EDUCATION = {
  school: 'Govt. Model Boys Higher Secondary School (GMHSS), Thycaud',
  city: 'Thiruvananthapuram, Kerala',
  program: 'Plus One (+1 / 11th Standard) — Computer Science',
  highlights: [
    {
      label: 'Current Track',
      detail: 'Plus One (+1 / 11th Standard) Computer Science Student',
    },
    {
      label: 'School',
      detail: 'Govt. Model Boys Higher Secondary School (GMHSS), Thycaud',
    },
    {
      label: 'Previous Milestone',
      detail: 'Kerala SSLC completed — May 2026',
    },
    {
      label: 'Programme',
      detail: 'Little KITEs — State Level',
    },
  ] as EducationHighlight[],
};

export const FREELANCE_HIGHLIGHTS: FreelanceHighlight[] = [
  {
    title: 'Video & Photo Editing',
    description: 'DaVinci Resolve, Premiere Pro, Kdenlive, CapCut',
  },
  {
    title: 'Photography & Videography',
    description: 'Canon EOS 1300D, event coverage',
  },
  {
    title: 'Graphic Designing & Brand Posters',
    description: 'Canva',
  },
  {
    title: 'Full-Stack Web & App Development',
    description: 'Next.js, TypeScript, Kotlin, Supabase, Neon Postgres',
  },
  {
    title: 'Multi-Cam Live Event Broadcasting',
    description: 'OBS Studio',
  },
  {
    title: 'R&D & IoT Prototyping',
    description: 'Arduino, ESP32, Raspberry Pi',
  },
];

export const TYPING_ROLES: string[] = [
  'Ethical Hacker',
  'CTF Player',
  'Full-Stack & IoT Builder',
  'Multi-Cam Event Streamer',
  'Bug Bounty Learner',
];

export const SOCIALS: SocialLinks = {
  githubUrl: 'https://github.com/TK9157',
  githubLabel: 'github.com/TK9157',
  linkedinUrl: 'https://www.linkedin.com/in/rj-roshan-dev-657291381/',
  linkedinLabel: 'linkedin.com/in/rj-roshan-dev',
  instagramMainUrl: 'https://instagram.com/roshxnjpg1',
  instagramMainHandle: '@roshxnjpg1',
  instagramAltUrl: 'https://instagram.com/roshxnjpg2',
  instagramAltHandle: '@roshxnjpg2',
  whatsappUrl: 'https://wa.me/',
};

export const OFFENSO_META = {
  title: 'Cybersecurity Training',
  academy: 'Offenso Hackers Academy',
  badge: 'Active Track — Offenso Online',
};

export const COURSES: CourseTrack[] = [
  {
    id: 'fundamentals',
    title: 'Cybersecurity Fundamentals',
    tag: 'Core',
    status: 'Active Focus',
    focus: 'Networking, Linux, Threat Landscapes & Security Foundations',
  },
  {
    id: 'bug-bounty',
    title: 'Bug Bounty Hunting (Practical)',
    tag: 'Web Sec',
    status: 'Active Focus',
    focus: 'Reconnaissance, OWASP Vulnerabilities & Proof-of-Concept Reporting',
  },
  {
    id: 'malware-analysis',
    title: 'Malware Analysis: Basics to Practice',
    tag: 'Reverse Eng',
    status: 'Enrolled Track',
    focus: 'Static Triage, Behavioral Inspection & Safe Lab Analysis',
  },
  {
    id: 'azure-soc',
    title: 'Azure Cloud Security & SOC Operations',
    tag: 'Cloud / SOC',
    status: 'Enrolled Track',
    focus: 'Cloud Identity, SIEM Monitoring & Incident Detection Workflows',
  },
  {
    id: 'ethical-hacking',
    title: 'Learn Ethical Hacking',
    tag: 'Red Team',
    status: 'Active Focus',
    focus: 'Enumeration, Practical Exploitation & CTF-Style Labs',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cybersecurity',
    category: 'Cybersecurity',
    accent: 'neon',
    items: [
      'Ethical Hacking',
      'Hardware Hacking',
      'Cyber Security Risk',
      'Cybersecurity',
      'Penetration Testing',
      'CTF',
      'OSINT',
      'Web Exploitation',
      'Wireless Auditing',
      'Android Security',
      'Reverse Engineering',
      'Kali Linux',
      'Arch Linux',
      'TryHackMe',
    ],
  },
  {
    id: 'networking-infrastructure',
    category: 'Networking & Infrastructure',
    accent: 'cyan',
    items: [
      'Computer Networking',
      'Network Engineering',
      'CCNA',
      'Cisco Systems Products',
      'Servers',
      'Web Hosting',
      'Amazon Web Services (AWS)',
      'Tailscale Mesh',
      'Docker',
      'UFW',
      'Samba',
      'Mumble (Murmur) PTT',
    ],
  },
  {
    id: 'web-app-software',
    category: 'Web, App & Software Development',
    accent: 'sky',
    items: [
      'Programming',
      'Full-Stack Development',
      'Software Development',
      'Web Development',
      'Web Applications',
      'C++',
      'Discord API',
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'Next.js',
      'Kotlin',
      'Gradle',
      'Python',
      'Supabase',
      'Neon Postgres',
      'Room Database',
      'Vercel',
      'GitHub',
      'VS Code',
      'Antigravity IDE',
    ],
  },
  {
    id: 'iot-hardware',
    category: 'IoT & Hardware',
    accent: 'violet',
    items: [
      'Internet of Things (IoT)',
      'Raspberry Pi',
      'Arduino',
      'Arduino IDE',
      'Arduino Uno R3',
      'Arduino Nano',
      'ESP32 DevKit V1',
      'ESP8266',
      'Digispark ATtiny85',
      'Home Assistant',
    ],
  },
  {
    id: 'media-design',
    category: 'Media & Design',
    accent: 'amber',
    items: [
      'Canva',
      'OBS Studio (Dual-Stream Live Broadcasts)',
      'Multi-Cam Event Streaming',
      'Photography',
      'Videography',
      'DaVinci Resolve',
      'Adobe Premiere Pro',
      'Kdenlive',
      'CapCut',
      'Canon EOS 1300D',
    ],
  },
];

export const PROJECT_FILTERS: ProjectFilterGroup[] = [
  'All',
  'Web & Apps',
  'IoT & Systems',
  'Cybersecurity',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sai-infotech-billing',
    title: 'SAI INFOTECH Billing Ecosystem',
    category: 'Full-Stack / Android / Desktop',
    filterGroup: 'Web & Apps',
    summary:
      'Cross-platform billing APK (saiinfotech-billing-apk), Windows EXE (sai-infotech-billing-exe), and web portal (sai-infotech-billing-server) with barcode sync, role-based auth, and remote printing over Tailscale.',
    details:
      'Built a unified invoicing ecosystem spanning an Android APK (saiinfotech-billing-apk), Windows desktop executable (sai-infotech-billing-exe), and web portal (sai-infotech-billing-server). Backed by Neon Postgres and local Room Database caching with barcode syncing, role-based authentication, and secure remote printing over Tailscale.',
    highlights: [
      'Android APK: saiinfotech-billing-apk (Kotlin + Room DB)',
      'Windows desktop client: sai-infotech-billing-exe',
      'Web portal & API: sai-infotech-billing-server',
      'Barcode sync, role-based auth & remote printing over Tailscale',
    ],
    stack: ['Kotlin', 'Room DB', 'Neon Postgres', 'Tailscale'],
    wide: true,
    statusLabel: 'Ecosystem',
  },
  {
    id: 'keyboard-fantasia',
    title: 'Keyboard Fantasia',
    category: 'Web Audio App',
    filterGroup: 'Web & Apps',
    summary:
      'Web music player built with Pradeep N featuring cassette track selectors, volume controls, and admin song management.',
    details:
      'Custom web music player developed in collaboration with Pradeep N. Features cassette-inspired track selectors, tactile volume controls, admin song management, and cloud media powered by Supabase and Vercel.',
    highlights: [
      'Built collaboratively with Pradeep N',
      'Cassette-style track selector & live volume controls',
      'Admin song management powered by Supabase',
    ],
    stack: ['Next.js', 'Supabase', 'Vercel'],
    liveUrl: 'https://keyboardfantasia.com',
    liveLabel: 'Live Site',
    mirrorUrl: 'https://keyboard-fantasia.vercel.app',
    mirrorLabel: 'Vercel Mirror',
    repoUrl: 'https://github.com/TK9157/keyboard-fantisia-web',
    repoLabel: 'GitHub Repo',
    statusLabel: 'Live',
  },
  {
    id: 'kcs-society-portal',
    title: 'KCS Society Portal & Gallery',
    category: 'Web Platform',
    filterGroup: 'Web & Apps',
    summary:
      'Community site and event photo gallery with Drive downloads, WhatsApp Business sharing, and activity logging.',
    details:
      'Community portal and event photo gallery engineered for fast delivery. Integrates Google OAuth login, Google Drive API sync and downloads, WhatsApp Business sharing, and automated activity logging via Google Sheets.',
    highlights: [
      'Google OAuth sign-in & protected flows',
      'Google Drive API photo downloads & gallery sync',
      'WhatsApp Business sharing & Sheets activity logging',
    ],
    stack: ['HTML/JS', 'Google OAuth', 'Google Drive API', 'Google Sheets'],
    liveUrl: 'https://kcsstvm.com',
    liveLabel: 'kcsstvm.com',
    statusLabel: 'Live',
  },
  {
    id: 'amhan',
    title: 'Amhan',
    category: 'Web Project',
    filterGroup: 'Web & Apps',
    summary: 'Live web project deployed on Netlify.',
    details: 'Production web project built and continuously deployed on Netlify.',
    highlights: [
      'Live deployment hosted on Netlify',
      'Public web build accessible at amhan.netlify.app',
    ],
    stack: ['Web', 'Netlify'],
    liveUrl: 'https://amhan.netlify.app',
    liveLabel: 'amhan.netlify.app',
    statusLabel: 'Live',
  },
  {
    id: 'orange-cat',
    title: 'Orange Cat',
    category: 'Web Project',
    filterGroup: 'Web & Apps',
    summary: 'Live web project deployed on Vercel.',
    details: 'Production web project built and deployed on Vercel edge infrastructure.',
    highlights: [
      'Live deployment hosted on Vercel',
      'Public web build accessible at orange-cat-eta.vercel.app',
    ],
    stack: ['Web', 'Vercel'],
    liveUrl: 'https://orange-cat-eta.vercel.app',
    liveLabel: 'orange-cat-eta.vercel.app',
    statusLabel: 'Live',
  },
  {
    id: 'home-ptt',
    title: 'Home-PTT Web Prototype',
    category: 'Next.js / Real-time',
    filterGroup: 'Web & Apps',
    summary:
      'Push-to-Talk web communication prototype built for fast voice messaging.',
    details:
      'Real-time Push-to-Talk web communication prototype engineered with Next.js 14 and TypeScript, leveraging Vercel Blob for audio clip storage and Ably for low-latency realtime message delivery.',
    highlights: [
      'Built on Next.js 14 App Router & TypeScript',
      'Fast audio clip handling via Vercel Blob',
      'Realtime channel signaling with Ably',
    ],
    stack: ['Next.js 14', 'TypeScript', 'Vercel Blob', 'Ably'],
    repoUrl: 'https://github.com/TK9157/Home-PTT',
    repoLabel: 'GitHub Repo',
    statusLabel: 'Prototype',
  },
  {
    id: 'smart-classroom-automation',
    title: 'Smart Classroom Automation',
    category: 'IoT & Embedded',
    filterGroup: 'IoT & Systems',
    summary:
      'Bidirectional occupancy counter (SmartClass.ino) automating classroom lights and fans.',
    details:
      'Arduino Uno R3 firmware (SmartClass.ino) combining an outer IR sensor and HC-SR04 ultrasonic sensor to track room entry and exit counts, displaying status on a 16×2 I2C LCD and switching lights and fans via a 2-channel relay module.',
    highlights: [
      'SmartClass.ino bidirectional entry/exit tracking',
      'IR Sensor + HC-SR04 Ultrasonic sensor pair',
      '16×2 I2C LCD readout & 2-channel relay automation',
    ],
    stack: [
      'Arduino Uno R3',
      'IR Sensor',
      'HC-SR04 Ultrasonic',
      '16x2 I2C LCD',
      '2-Channel Relay',
    ],
    statusLabel: 'Hardware',
  },
  {
    id: 'homelab-ptt-node',
    title: 'Homelab & Private PTT Node',
    category: 'Networking & Linux',
    filterGroup: 'IoT & Systems',
    summary:
      '24/7 Wi-Fi-to-Ethernet NAT router (skull), firewall, file server, Home Assistant host, and private Push-to-Talk walkie-talkie mesh.',
    details:
      'Headless Raspberry Pi 3B node (hostname: skull) operating 24/7 as a Wi-Fi-to-Ethernet NAT router with UFW firewall rules, Samba file shares, Dockerized Home Assistant, Tailscale mesh VPN, and a private Mumble (Murmur) Push-to-Talk server.',
    highlights: [
      '24/7 Wi-Fi-to-Ethernet NAT router node (skull)',
      'Tailscale mesh networking & UFW firewall hardening',
      'Docker Home Assistant & LAN Samba file server',
      'Private Mumble (Murmur) walkie-talkie PTT server',
    ],
    stack: ['Raspberry Pi 3B', 'Tailscale', 'UFW', 'Samba', 'Docker', 'Mumble'],
    statusLabel: 'Homelab',
  },
  {
    id: 'desktop-voice-assistants',
    title: 'Desktop Voice & Automation Assistants',
    category: 'Python / AI',
    filterGroup: 'IoT & Systems',
    summary:
      'Wake-word desktop assistants (jarvis.py, cyberdeck_pro.pyw, OpenJarvis) for local workflow automation.',
    details:
      'Suite of Python-powered wake-word desktop assistants (jarvis.py, cyberdeck_pro.pyw, and OpenJarvis) connecting cloud APIs with local Windows and Linux scripts to automate repetitive daily workflows.',
    highlights: [
      'jarvis.py & cyberdeck_pro.pyw desktop controllers',
      'OpenJarvis automation architecture',
      'Cross-platform Windows/Linux workflow triggers',
    ],
    stack: ['Python', 'Cloud APIs', 'Windows/Linux'],
    statusLabel: 'Automation',
  },
  {
    id: 'osint-digital-hygiene-workshop',
    title: 'OSINT & Digital Hygiene Workshop',
    category: 'Cybersecurity / Community',
    filterGroup: 'Cybersecurity',
    summary:
      'Live student demonstration covering cyber vulnerabilities, cyberbullying, social engineering, and public camera exposure risks.',
    details:
      'Community cybersecurity awareness session featuring live demonstrations on OSINT footprints, common cyber vulnerabilities, cyberbullying prevention, social engineering tactics, and risks surrounding exposed public cameras.',
    highlights: [
      'Live OSINT & digital footprint demonstrations',
      'Cyberbullying awareness & defensive digital hygiene',
      'Social engineering & public camera exposure walkthroughs',
    ],
    stack: ['OSINT', 'Social Engineering', 'Digital Hygiene'],
    wide: true,
    statusLabel: 'Workshop',
  },
];

export const SETUP_SPECS: SetupSpec[] = [
  {
    label: 'Homelab Node',
    value: 'Raspberry Pi 3B (skull) — 24/7 Wi-Fi-to-Ethernet NAT router',
  },
  {
    label: 'Networking & Security',
    value: 'Tailscale Mesh, UFW Firewall, Samba, Mumble (Murmur) PTT',
  },
  {
    label: 'Self-Hosted Services',
    value: 'Docker, Home Assistant, private PTT walkie-talkie mesh',
  },
  {
    label: 'Security Lab & OS',
    value: 'Kali Linux, Arch Linux, StrykerOSS, TryHackMe, Metasploitable',
  },
  {
    label: 'IoT Hardware',
    value: 'Arduino Uno R3, Arduino Nano, ESP32 DevKit V1, ESP8266, Digispark ATtiny85',
  },
  {
    label: 'Media Rig',
    value: 'OBS Studio (dual-stream), Canon EOS 1300D, USB HDMI Capture Card, Digitek Wireless Mic',
  },
  {
    label: 'Dev Environment',
    value: 'Next.js, TypeScript, Kotlin, Gradle, Python, VS Code, Antigravity IDE (agy)',
  },
];

export const TERMINAL_QUICK_COMMANDS = [
  'help',
  'whoami',
  'edu',
  'courses',
  'projects',
  'skills',
  'setup',
  'socials',
  'flag',
  'clear',
] as const;
