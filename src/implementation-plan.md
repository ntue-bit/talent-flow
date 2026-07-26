# Phase 1 Implementation Plan

## 1. File Directory Structure
src/
├── components/
│   ├── candidate/
│   │   ├── JobSearchPage.tsx
│   │   ├── ApplicationStatusDashboard.tsx
│   │   └── CVUploadModal.tsx
│   ├── employer/
│   │   ├── ATSKanbanBoard.tsx
│   │   ├── CandidateMatchScoring.tsx
│   │   └── InterviewScheduler.tsx
│   ├── admin/
│   │   ├── RBACDashboard.tsx
│   │   ├── ModerationQueue.tsx
│   │   └── MonetizationAnalytics.tsx
│   └── ui/
│       ├── Button.tsx
│       └── ToastNotifier.tsx
├── hooks/
│   └── useAuth.ts
├── integrations/
│   └── supabase/
│       └── client.ts
├── pages/
│   ├── Index.tsx
│   └── AuthLanding.tsx
├── utils/
│   └── salaryRangeSlider.tsx
└── types/
    └── Job.ts

## 2. Proposed Supabase PostgreSQL Schema
| Table Name          | Purpose                          | RLS Policies                                                                 |
|---------------------|----------------------------------|------------------------------------------------------------------------------|
| users               | Auth & role management           | - authenticated can only see their own row (id = auth.uid())                 |
| applications        | Candidate applications           | - authenticated can only see their own apps (user_id = auth.uid())           |
| jobs                | Employer job listings            | - employer_id = auth.uid() for employers; admin has full access              |
| candidate_profiles  | Candidate CV/skills data         | - authenticated can only edit their own profile (id = auth.uid())            |
| application_history | Track application status changes | - admin or changed_by_user_id = auth.uid() can view/edit                     |
| saved_jobs          | Candidate saved job list         | - authenticated can only see their own saved jobs (user_id = auth.uid())     |
| employers           | Employer company profiles        | - authenticated can only edit their own employer (id = auth.uid())           |
| job_alerts          | Candidate job alerts             | - candidate_id = auth.uid() for candidates                                   |

Example RLS Policy for applications:
```sql
CREATE POLICY "UserApplicationsOnly" ON applications
FOR SELECT TO authenticated
USING (user_id = auth.uid());
```

## 3. Step 1 Component Execution Order
First Component to Build:
src/components/candidate/JobSearchPage.tsx
- Purpose: Candidate-facing job search interface with:
  - Salary range slider (integrated with jobs.salary_min/max)
  - Quick apply button (creates applications entry)
  - Filter by job type/location
- Dependencies:
  - supabase client for querying jobs table
  - useAuth hook for user session
  - salaryRangeSlider.tsx utility