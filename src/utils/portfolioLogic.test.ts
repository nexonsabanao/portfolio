import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjects,
  filterSkills,
  getUniqueProjectTags,
  generateAtsPlainTextResume,
} from './portfolioLogic';
import { ProjectItem, TechnicalSkill, ProfileData, ExperienceItem } from '../types/portfolio';

const mockProjects: ProjectItem[] = [
  {
    id: 'nutriority-app',
    title: 'Workout & Nutrition Planner Android App',
    subtitle: 'Native Mobile Health & Fitness Tracker',
    summary: 'Native Android fitness planner with Firestore',
    fullDescription: 'Android app with Kotlin and Firebase',
    category: 'Android & Mobile',
    image: '/test-nutriority.jpg',
    tags: ['Kotlin', 'Android Studio', 'Firebase Firestore'],
    keyHighlights: [{ label: 'Platform', value: 'Android' }],
    technicalFeatures: ['Kotlin architecture', 'Firestore sync'],
    githubUrl: 'https://github.com/nexonsabanao',
    featured: true,
  },
  {
    id: 'weather-flood-alert',
    title: 'Weather-based Flood Alert System',
    subtitle: 'IoT Telemetry & Emergency Notification',
    summary: 'IoT weather early-warning platform',
    fullDescription: 'ESP32 and LilyGO TTGO T-SIM firmware',
    category: 'IoT & Embedded Systems',
    image: '/test-flood.jpg',
    tags: ['C++', 'Arduino', 'ESP32'],
    keyHighlights: [{ label: 'Microcontroller', value: 'ESP32' }],
    technicalFeatures: ['Embedded C++', 'GSM Alerting'],
    githubUrl: 'https://github.com/nexonsabanao',
    featured: true,
  },
];

const mockSkills: TechnicalSkill[] = [
  {
    name: 'TypeScript',
    category: 'programming',
    level: 'Intermediate',
    featured: true,
    tags: ['Frontend', 'Types'],
  },
  {
    name: 'Firebase Firestore',
    category: 'mobile_cloud',
    level: 'Intermediate',
    featured: true,
    tags: ['Cloud NoSQL'],
  },
];

const mockProfile: ProfileData = {
  name: 'Nexon Jr. Y. Sabañao',
  fullNameFormal: 'Nexon Jr. Y. Sabañao',
  degree: 'Bachelor of Science in Information Technology',
  executiveHeadline: 'Detail-oriented IT graduate with hands-on web, mobile, and IoT experience.',
  email: 'nexonjrsabanao@gmail.com',
  phone: '+639167306105',
  location: 'Cavite, Philippines',
  githubUrl: 'https://github.com/nexonsabanao',
  githubUsername: 'nexonsabanao',
  avatarImage: '/avatar.jpg',
  education: {
    degree: 'BS Information Technology',
    institution: 'Cavite State University',
    graduationDate: 'July 2026',
    highlights: ['Nutriority Mobile App', 'Briane Flood Alert System'],
  },
  targetRoles: ['Full-Stack Developer'],
  corePillars: [],
};

const mockExperience: ExperienceItem[] = [
  {
    id: 'asdc-document-controller',
    role: 'Document Controller',
    company: 'Asia Structural Developer Corporation',
    location: 'Philippines',
    employmentType: 'Full-Time',
    startDate: 'November 2026',
    endDate: 'Present',
    current: true,
    summary: 'Document control and records management',
    responsibilities: ['Managed project documents', 'Tracked revisions'],
    toolsUsed: ['Excel'],
  },
];

test('filterProjects returns all projects when category is "all"', () => {
  const result = filterProjects(mockProjects, 'all');
  assert.equal(result.length, 2);
});

test('filterProjects filters accurately by "Android & Mobile"', () => {
  const result = filterProjects(mockProjects, 'Android & Mobile');
  assert.equal(result.length, 1);
  assert.deepEqual(
    result.map((project) => project.id),
    ['nutriority-app']
  );
});

test('filterProjects filters accurately by "IoT & Embedded Systems"', () => {
  const result = filterProjects(mockProjects, 'IoT & Embedded Systems');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'weather-flood-alert');
});

test('filterSkills filters by category correctly', () => {
  const result = filterSkills(mockSkills, 'programming');
  assert.equal(result.length, 1);
  assert.equal(result[0].name, 'TypeScript');
});

test('getUniqueProjectTags collects unique tags', () => {
  const tags = getUniqueProjectTags(mockProjects);
  assert.ok(tags.includes('Kotlin'));
  assert.ok(tags.includes('Firebase Firestore'));
  assert.ok(tags.includes('ESP32'));
  assert.equal(tags.length, 6);
});

test('generateAtsPlainTextResume has summary, experience, skills, and education without projects', () => {
  const resume = generateAtsPlainTextResume(mockProfile, mockExperience, mockProjects);
  assert.ok(resume.includes('NEXON JR. Y. SABAÑAO'));
  assert.ok(resume.includes('SUMMARY'));
  assert.ok(resume.includes('WORK EXPERIENCE'));
  assert.ok(resume.includes('SKILLS'));
  assert.ok(resume.includes('EDUCATION'));
  assert.ok(resume.includes('Asia Structural Developer Corporation'));
  assert.ok(resume.includes('(November 2026 - Present)'));
  assert.ok(!resume.includes('PROJECTS'));
  assert.ok(!resume.includes('Workout & Nutrition Planner Android App'));
});
