export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Security & IoT' | 'Information Systems' | 'Data Analytics' | 'Mobile & Web';
  categoryLabel: string;
  badge: string;
  summary: string;
  problem: string;
  solution: string;
  impactMetrics: { label: string; value: string; detail: string }[];
  techStack: string[];
  architectureSteps: { step: string; title: string; description: string }[];
  demoType: 'cctv' | 'erp' | 'analytics' | 'mobile';
  featuredImage: string;
  clientOrOrg: string;
}

export interface RecruiterRoleMatch {
  id: string;
  roleTitle: string;
  matchScore: number;
  tagline: string;
  topCapabilities: string[];
  matchedProjects: string[];
  whyHireArgument: string;
  recommendedNextStep: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  option: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: { name: string; level: number; highlight?: boolean }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
