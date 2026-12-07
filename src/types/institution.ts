export type Language = 'en' | 'km';

export interface LocalizedText {
  en: string;
  km: string;
}

export interface AnnouncementItem {
  id: string;
  referenceNo: string;
  title: LocalizedText;
  summary: LocalizedText;
  fullText: LocalizedText[];
  category: 'policy' | 'procurement' | 'recruitment' | 'advisory';
  categoryLabel: LocalizedText;
  date: string;
  dateKm: string;
  isUrgent: boolean;
  isFeatured?: boolean;
  image?: string;
  issuer: LocalizedText;
}

export interface EventItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  fullDescription: LocalizedText;
  date: string;
  dateKm: string;
  time: LocalizedText;
  location: LocalizedText;
  status: 'open' | 'upcoming' | 'completed';
  statusLabel: LocalizedText;
  image: string;
  organizer: LocalizedText;
  agenda: LocalizedText[];
}

export interface ActivityItem {
  id: string;
  title: LocalizedText;
  date: string;
  dateKm: string;
  location: LocalizedText;
  description: LocalizedText;
  details: LocalizedText;
  image?: string;
  visualVariant: 'workshop' | 'library' | 'summit' | 'briefing';
  featured?: boolean;
}

export interface LeadershipMember {
  id: string;
  name: LocalizedText;
  position: LocalizedText;
  department: LocalizedText;
  tenure: LocalizedText;
  bio: LocalizedText;
  portrait?: string;
  initials: string;
}

export interface DepartmentDivision {
  id: string;
  code: string;
  name: LocalizedText;
  head: LocalizedText;
  mandate: LocalizedText;
  units: LocalizedText[];
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: LocalizedText;
  context: LocalizedText;
  iconKey: 'projects' | 'activities' | 'achievements' | 'departments' | 'publications' | 'partners';
}

export interface NewsArticle {
  id: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  body: LocalizedText[];
  category: LocalizedText;
  date: string;
  dateKm: string;
  author: LocalizedText;
  authorRole: LocalizedText;
  image?: string;
  featured?: boolean;
  readTime: LocalizedText;
}

export interface GalleryItem {
  id: string;
  mediaType: 'photo' | 'video';
  category: 'conferences' | 'fieldwork' | 'campus' | 'ceremonies';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  caption: LocalizedText;
  date: string;
  image?: string;
  duration?: string;
  aspectClass: string;
}

export interface ResearchProject {
  id: string;
  code: string;
  title: LocalizedText;
  summary: LocalizedText;
  objectives: LocalizedText[];
  findings: LocalizedText;
  division: LocalizedText;
  category: 'policy' | 'economy' | 'digital' | 'society';
  categoryLabel: LocalizedText;
  period: LocalizedText;
  status: 'ongoing' | 'completed';
  statusLabel: LocalizedText;
  leadResearcher: LocalizedText;
  image?: string;
}
