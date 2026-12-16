import {
  ProfileData,
  TechnicalSkill,
  AccomplishmentMetric,
  ProjectItem,
  ExperienceItem,
} from '../types/portfolio';

import avatarImg from '../assets/images/grad_pic.JPG';
import projectNutriorityImg from '../assets/images/nutriority_showcase_v2_1790691562399.jpg';
import projectFloodAlertImg from '../assets/images/briane_flood_alert_showcase_1790692098215.jpg';

export const profileData: ProfileData = {
  name: 'Nexon Jr. Y. Sabañao',
  fullNameFormal: 'Nexon Jr. Y. Sabañao',
  degree: 'Bachelor of Science in Information Technology',
  executiveHeadline:
    'Detail-oriented Document Controller at Asia Structural Developer Corporation with a Bachelor of Science in Information Technology and hands-on experience in full-stack web applications (React, TypeScript), mobile apps (Kotlin, Flutter), embedded IoT systems (ESP32, C++), and data management in Excel. Organized, adaptable, and focused on accurate documentation and reliable technical work.',
  email: 'nexonjrsabanao@gmail.com',
  phone: '+639167306105',
  location: 'Trece Martires, Cavite, Philippines 4109',
  githubUrl: 'https://github.com/nexonsabanao',
  githubUsername: 'nexonsabanao',
  facebookUrl: 'https://www.facebook.com/Niccosy1',
  instagramUrl: 'https://www.instagram.com/akroma_22/',
  avatarImage: avatarImg,
  education: {
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Cavite State University',
    graduationDate: 'Graduated August 2026',
    location: 'Cavite, Philippines',
    highlights: [
      'Hands-on technical capstone development across full-stack web, cross-platform mobile, and IoT hardware',
    ],
  },
  targetRoles: [
    'Junior / Associate Software Developer',
    'Frontend / Full-Stack Web Developer (React & TypeScript)',
    'Android / Mobile Developer (Kotlin)',
    'Python & Backend Developer',
    'IoT & Embedded Systems Engineer',
    'IT Operations & Data Specialist',
  ],
  corePillars: [
    {
      title: 'Modern Web Application Development',
      description:
        'Built responsive, component-driven web applications with React, TypeScript, and Tailwind CSS, with clean state management and accessible user interfaces.',
      metrics: 'React · TypeScript · Tailwind CSS · REST APIs',
    },
    {
      title: 'Native Android & Firebase Cloud',
      description:
        'Built full-featured Android application (Nutriority) using Kotlin, XML layouts, and real-time Firestore cloud database synchronization.',
      metrics: 'Kotlin · Android Studio · Firestore NoSQL',
    },
    {
      title: 'IoT Telemetry & Emergency Operations',
      description:
        'Engineered early-warning flood telemetry using ESP32 & Arduino C++, combined with MDRRMO disaster operational support and data tracking.',
      metrics: 'ESP32 · LilyGO T-SIM · MS Excel',
    },
  ],
};

export const technicalSkills: TechnicalSkill[] = [
  // Web & Full-Stack
  {
    name: 'TypeScript & JavaScript',
    category: 'programming',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Type-safe frontend logic, interfaces, modular state management, and modern ESNext features',
    tags: ['TypeScript', 'ESNext', 'Clean Code', 'Type Safety'],
  },
  {
    name: 'React',
    category: 'mobile_cloud',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Component-driven UI, custom hooks, reactive state flow, and accessible web application design',
    tags: ['Hooks', 'Component Architecture', 'State Flow', 'SPA'],
  },
  {
    name: 'Tailwind CSS',
    category: 'mobile_cloud',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Utility-first modern styling, responsive layouts, design tokens, and dark mode themes',
    tags: ['Responsive Layouts', 'Design Tokens', 'Dark Mode'],
  },

  // Core Languages
  {
    name: 'Python',
    category: 'programming',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Automation scripting, backend algorithmic logic, data processing, and API integrations',
    tags: ['Scripting', 'Automation', 'Data Processing', 'APIs'],
  },
  {
    name: 'Kotlin',
    category: 'programming',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Native Android mobile architecture, ViewModels, and responsive layout handlers',
    tags: ['Mobile', 'Android Studio', 'Coroutines'],
  },
  {
    name: 'C++',
    category: 'programming',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Embedded microcontroller logic, Arduino firmware, and memory-efficient algorithms',
    tags: ['Embedded Systems', 'Algorithms', 'Firmware'],
  },

  // Mobile & Cloud
  {
    name: 'Flutter & Dart',
    category: 'mobile_cloud',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Cross-platform mobile application development, reactive widgets, state management, and responsive UI',
    tags: ['Flutter', 'Dart', 'Cross-Platform', 'Mobile UI'],
  },
  {
    name: 'Android Studio & XML',
    category: 'mobile_cloud',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Native Android UI layout design, Material standards, and APK publishing',
    tags: ['Android', 'XML Layouts', 'Mobile UI'],
  },
  {
    name: 'Firebase Firestore & Cloud',
    category: 'mobile_cloud',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Real-time cloud database, authentication, and document synchronization',
    tags: ['Cloud NoSQL', 'Authentication', 'Realtime Sync'],
  },

  // Hardware & IoT
  {
    name: 'ESP32 & Arduino (LilyGO TTGO T-SIM)',
    category: 'hardware_iot',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Sensor data processing, GSM/cellular emergency telemetry, and board wiring',
    tags: ['IoT', 'Microcontrollers', 'GSM Alerts', 'Telemetry'],
  },

  // Office & Operational Tools
  {
    name: 'Microsoft Excel (Data Management)',
    category: 'office_data',
    level: 'Intermediate',
    featured: true,
    highlightText: 'Spreadsheet organization, record structuring, operational reporting, and data analysis',
    tags: ['Data Management', 'Record Keeping', 'Reporting'],
  },
  {
    name: 'Microsoft Word & PowerPoint',
    category: 'office_data',
    level: 'Intermediate',
    featured: false,
    highlightText: 'Technical documentation, incident logging, and official report presentations',
    tags: ['Documentation', 'Presentations'],
  },
];

export const accomplishmentMetrics: AccomplishmentMetric[] = [
  {
    id: 'document-control',
    metric: 'Document Control',
    label: 'Asia Structural Developer Corporation',
    context: 'Document Management & Records',
    description:
      'Control project documents, track revisions, and maintain registers and transmittal logs for engineering and construction teams.',
    category: 'operations',
  },
  {
    id: 'mobile-app',
    metric: 'Full-Stack Mobile',
    label: 'Nutriority Android App',
    context: 'Kotlin & Firebase Firestore',
    description:
      'Developed and deployed native Android application featuring real-time Firestore sync, custom XML UI layouts, and exercise API integration.',
    category: 'software',
  },
  {
    id: 'iot-alert',
    metric: 'Hardware Telemetry',
    label: 'Barangay Flood Alert System',
    context: 'LilyGO TTGO T-SIM & C++',
    description:
      'Engineered early warning telemetry system reading environmental sensors and dispatching automated emergency alerts over GSM.',
    category: 'iot',
  },
  {
    id: 'mdrrmo-ops',
    metric: 'Operational Support',
    label: 'MDRRMO Indang Support',
    context: 'Emergency Operations & Excel',
    description:
      'Assisted disaster operations, coordinated team drills, and organized operational incident records in Microsoft Excel.',
    category: 'operations',
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'nutriority-app',
    title: 'Nutriority',
    subtitle: 'Workout & Nutrition Planner Android App',
    resumeTitle: 'Nutriority - Workout & Nutrition Planner Android App',
    category: 'Android & Mobile',
    summary:
      'Native Android fitness planner app built with Kotlin, featuring real-time Firebase Firestore data synchronization, custom XML UI layouts, and API-based exercise data.',
    fullDescription:
      'Nutriority is a native Android application built to assist users with daily workout and nutrition planning. Developed in Android Studio using Kotlin, it connects with Firebase Firestore for real-time document synchronization and user authentication. UI layouts were designed natively in XML for fast, responsive rendering.',
    image: projectNutriorityImg,
    tags: ['Kotlin', 'Android Studio', 'Firebase Firestore', 'XML Layouts', 'REST APIs'],
    keyHighlights: [
      { label: 'Platform', value: 'Android (Native)' },
      { label: 'Backend', value: 'Firebase Firestore' },
      { label: 'Language', value: 'Kotlin / Java' },
      { label: 'Repository', value: 'github.com/nexonsabanao/Nutriority' },
    ],
    technicalFeatures: [
      'Structured Kotlin architecture with view model bindings',
      'Integrated Firebase Firestore for user and planner data',
      'Custom XML layouts following clean mobile design guidelines',
      'API-based exercise data ingestion and planner logic',
    ],
    resumeTechStack: 'Kotlin · Android Studio · Firebase Firestore · XML Layouts',
    resumeBulletPoints: [
      'Developed native Android fitness app using Kotlin and Android Studio with MVVM architecture and Material XML layouts.',
      'Integrated Firebase Firestore for real-time authentication and cloud synchronization of workout routines and nutrition logs.',
    ],
    liveUrl: 'https://nutriority.github.io/Installer',
    githubUrl: 'https://github.com/nexonsabanao/Nutriority',
    featured: true,
  },
  {
    id: 'weather-flood-alert',
    title: 'Briane',
    subtitle: 'Weather-based Flood Alert System for Barangay',
    resumeTitle: 'Briane - Weather-based Flood Alert System for Barangay',
    category: 'IoT & Embedded Systems',
    summary:
      'Disaster risk reduction early-warning platform combining embedded C++ firmware on a LilyGO TTGO T-SIM board with a lightweight HTML/CSS web monitoring interface.',
    fullDescription:
      'Engineered an IoT weather and flood monitoring station for local community disaster risk mitigation. Uses an Arduino-compatible LilyGO TTGO T-SIM board with embedded C++ logic to track precipitation and water level thresholds, triggering automated alerts alongside a web dashboard UI.',
    image: projectFloodAlertImg,
    tags: ['C++', 'Arduino', 'LilyGO TTGO T-SIM', 'ESP32', 'HTML / CSS', 'GSM Telemetry'],
    keyHighlights: [
      { label: 'Microcontroller', value: 'LilyGO T-SIM / ESP32' },
      { label: 'Firmware', value: 'Embedded C++' },
      { label: 'Web UI', value: 'HTML & CSS' },
      { label: 'Repository', value: 'github.com/nexonsabanao/Briane' },
    ],
    technicalFeatures: [
      'Embedded C++ firmware for continuous sensor monitoring and threshold triggers',
      'Cellular GSM connectivity for emergency notification broadcasts',
      'Clean web interface built with HTML and CSS for real-time telemetry viewing',
      'Automated weather forecast and alert evaluation logic',
    ],
    resumeTechStack: 'Embedded C++ · LilyGO TTGO T-SIM · ESP32 · HTML / CSS',
    resumeBulletPoints: [
      'Engineered embedded C++ firmware for LilyGO TTGO T-SIM / ESP32 reading water level sensors and dispatching emergency GSM SMS alerts.',
      'Developed a responsive web monitoring interface using HTML/CSS for real-time environmental telemetry observation.',
    ],
    liveUrl: 'https://weather-project-a5fb5.web.app/',
    githubUrl: 'https://github.com/nexonsabanao/Briane',
    featured: true,
  },
];

export const workExperience: ExperienceItem[] = [
  {
    id: 'asdc-document-controller',
    role: 'Document Controller',
    company: 'Asia Structural Developer Corporation',
    location: 'General Trias, Cavite',
    employmentType: 'Full-Time',
    startDate: 'November 2026',
    endDate: 'Present',
    current: true,
    summary:
      'Manage project documents, records, and document control workflows for engineering and construction projects.',
    responsibilities: [
      'Maintain and control project documents, drawings, and technical records in the document management system.',
      'Track document revisions, issue status, and approvals, and keep document registers and transmittal logs up to date.',
      'Distribute controlled documents to project teams and stakeholders, and file electronic and physical records.',
    ],
    toolsUsed: [
      'Document Management System',
      'Microsoft Excel',
      'Microsoft Word & PowerPoint',
      'Document Registers & Transmittals',
    ],
  },
  {
    id: 'mdrrmo-assistant',
    role: 'Office Assistant',
    company: 'Municipal Disaster Risk Reduction and Management Office (MDRRMO)',
    location: 'Indang, Cavite, Philippines',
    employmentType: 'On-the-Job Training',
    startDate: 'February 2026',
    endDate: 'May 2026',
    current: false,
    summary:
      'Provided administrative support, operational data management, and emergency response coordination for the municipal disaster risk reduction agency.',
    responsibilities: [
      'Structured and managed operational disaster records, incident logs, and reporting databases using Microsoft Excel.',
      'Coordinated with emergency response personnel and staff during municipal preparedness drills and operations.',
      'Supported administrative documentation, file archiving, and inter-agency disaster preparedness reports.',
    ],
    toolsUsed: [
      'Microsoft Excel',
      'Microsoft Word & PowerPoint',
      'Incident Reports & Records',
    ],
  },
];

export const accessibilityReportData = {
  wcagLevel: 'WCAG 2.1 AA / AAA',
  overallScore: '100 / 100',
  contrastRatio: '8.4:1 (Pass AAA)',
  checks: [
    {
      rule: '1.4.3 Contrast (Minimum)',
      requirement: 'Text contrast exceeds 4.5:1 for normal text and 3:1 for large text',
      status: 'Passed (8.4:1)',
      score: '100%',
    },
    {
      rule: '2.1.1 Keyboard Accessible',
      requirement: 'All functionality operable through keyboard with visible focus styles',
      status: 'Passed',
      score: '100%',
    },
    {
      rule: '2.4.1 Bypass Blocks',
      requirement: 'Skip to main content mechanism provided at top of page',
      status: 'Passed',
      score: '100%',
    },
    {
      rule: '4.1.2 Name, Role, Value',
      requirement: 'Semantic HTML5 structure and correct ARIA landmarks',
      status: 'Passed',
      score: '100%',
    },
  ],
};
