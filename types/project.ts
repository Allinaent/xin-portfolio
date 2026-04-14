export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  category: ('web' | 'mobile' | 'opensource' | 'design')[];
  techStack: string[];
  thumbnail: string;
  images: string[];
  features: string[];
  demoUrl?: string;
  sourceUrl?: string;
  date: string;
  featured: boolean;
}
