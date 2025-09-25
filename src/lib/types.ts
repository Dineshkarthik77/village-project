import type { User } from 'firebase/auth';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  points: number;
  role: 'user' | 'admin';
  skills?: string[];
  interests?: string[];
}

export type AppUser = User | null;

export interface AuthContextType {
  user: AppUser;
  userProfile: UserProfile | null;
  loading: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  budgetSanctioned: number;
  budgetUsed: number;
  status: 'planning' | 'ongoing' | 'completed' | 'on-hold';
  location: string;
  imageURL: string;
  imageHint: string;
  timeline: {
    name: string;
    date: string;
  }[];
}
