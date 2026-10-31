export interface ProfileData {
  id?: string;
  fullName: string;
  headline: string;
  bio: string;
  educationDegree: string;
  educationStatus: string;
  experienceAi: string;
  experienceComputer: string;
  experienceWeb: string;
  experienceServices: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
  linkedin: string;
  avatarUrl: string;
  websiteTitle: string;
  seoDescription: string;
  updatedAt?: string;
}

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
  tags: string;
  isUpcoming: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SkillData {
  id: string;
  name: string;
  category: 'Frontend' | 'Languages' | 'AI Tools' | 'Fundamentals' | 'General';
  icon: string;
  order: number;
  createdAt?: string;
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface AdminUser {
  uid: string;
  email: string;
  role: 'admin';
  createdAt?: string;
}
