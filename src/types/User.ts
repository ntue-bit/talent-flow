export type UserRole = 'candidate' | 'employer' | 'admin';

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  role: UserRole;
  created_at: Date;
  updated_at: Date;
}