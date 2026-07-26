export type JobType = "full-time" | "part-time" | "contract" | "freelance";
export type ExperienceLevel = "entry" | "id" | "senior" | "executive";

export interface Job {
  id: string;
  employer_id: string;
  title: string;
  description: string;
  location: string;
  job_type: JobType;
  experience_level: ExperienceLevel;
  salary_min: number;
  salary_max: number;
  currency: string;
  pay_period: "yearly" | "monthly" | "hourly";
  is_salary_negotiable: boolean;
  skills: string[];
  benefits: string[];
  is_featured: boolean;
  is_active: boolean;
  expires_at?: string;
  created_at: string;
  updated_at: string;
  employer_name?: string;
  employer_website?: string;
}