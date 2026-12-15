export interface ProjectFeedback {
  clientName: string;
  role: string;
  comment: string;
}

export interface Project {
  id: string;
  testimonialId?: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  image?: string;
  video?: string;
  tools: string[];
  market: string;
  images?: string[];
  videos?: string[];
  link?: string;
  feedback?: ProjectFeedback;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
  featured?: boolean;
  trustpilotUrl?: string;
  projectIds?: string[];
}

export interface Technology {
  name: string;
  src: string;
}

export interface Author {
  id: string;
  name: string;
  role: string;
  jobTitle: string;
  url: string;
  avatar: string;
  bio: string;
  sameAs: string[];
}
