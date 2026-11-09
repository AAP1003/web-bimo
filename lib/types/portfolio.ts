export type Language = 'id' | 'en';
export type Theme = 'light' | 'dark';

export type ProjectCategory = 'all' | 'operations' | 'business_dev' | 'research';

export interface Project {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  title: {
    id: string;
    en: string;
  };
  subtitle: {
    id: string;
    en: string;
  };
  organization: string;
  period: string;
  image: string;
  gallery?: string[];
  summary: {
    id: string;
    en: string;
  };
  impactMetrics: {
    label: { id: string; en: string };
    value: string;
  }[];
  responsibilities: {
    id: string[];
    en: string[];
  };
  tools: string[];
  keyOutcome: {
    id: string;
    en: string;
  };
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  image?: string;
  role: { id: string; en: string };
  organization: string;
  location: string;
  period: string;
  type: string;
  badge?: string;
  bulletPoints: {
    id: string[];
    en: string[];
  };
  skills: string[];
}

export interface EducationItem {
  id: string;
  degree: { id: string; en: string };
  institution: string;
  faculty: { id: string; en: string };
  period: string;
  location: string;
  status: { id: string; en: string };
  highlights: {
    id: string[];
    en: string[];
  };
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  category: 'hr' | 'data' | 'language';
  status: { id: string; en: string };
  description: { id: string; en: string };
}

export interface SkillCategory {
  title: { id: string; en: string };
  skills: string[];
}
