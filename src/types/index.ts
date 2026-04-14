export type ProjectCategory = 'all' | 'web' | 'mobile' | 'design' | 'opensource';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: Exclude<ProjectCategory, 'all'>;
  thumbnail: string;
  images: string[];
  technologies: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
  date: string;
  featured: boolean;
}

export interface FilterCategory {
  id: ProjectCategory;
  label: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  author: string;
  email: string;
  social: SocialLink[];
}
