export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  imageUrl: string;
  badge?: string;
}

export interface BeforeAfterProject {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  location: string;
  completionTime: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'stonework' | 'brickwork' | 'retaining-walls' | 'chimneys' | 'concrete';
  image: string;
  location: string;
  scope: string;
  duration: string;
  highlight: string;
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  serviceType: string;
  comment: string;
  verified: boolean;
  avatar?: string;
}

export interface EstimatorState {
  step: number;
  projectType: string;
  projectScope: string;
  approxDimensions: string;
  timeline: string;
  photoUploaded: boolean;
  photoName?: string;
  fullName: string;
  phone: string;
  email: string;
  zipCode: string;
  notes: string;
}
