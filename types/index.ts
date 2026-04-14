export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  category: 'web' | 'mobile' | 'design';
  technologies: string[];
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  completionDate: string;
}

export interface Skill {
  name: string;
  icon: string;
  category: 'frontend' | 'backend' | 'tools' | 'design';
}

export interface NavItem {
  label: string;
  href: string;
}
