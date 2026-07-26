export type { Job, JobType, ExperienceLevel } from "./Job";
export type { UserProfile, UserRole } from "./User";

export interface Application {
  id: string;
  user_id: string;
  job_id: string;
  status: string;
  applied_at?: string;
  created_at: string;
  updated_at: string;
  candidate_name?: string;
  candidate_email?: string;
  job_title?: string;
  interview_date?: string;
  interview_notes?: string;
}