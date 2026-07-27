"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  User, 
  FileText, 
  Mail, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Sparkles,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface CandidateApplication {
  id: string;
  candidate_name: string;
  candidate_email: string;
  job_title: string;
  status: "Applied" | "Screening" | "Interview" | "Offer" | "Hired" | "Rejected";
  match_score?: number;
  applied_at: string;
  skills?: string[];
}

const mockApplications: CandidateApplication[] = [
  {
    id: "app-1",
    candidate_name: "Alex Morgan",
    candidate_email: "alex.morgan@tech.io",
    job_title: "Senior Full Stack Engineer",
    status: "Applied",
    match_score: 94,
    applied_at: "2 hours ago",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    id: "app-2",
    candidate_name: "Sarah Chen",
    candidate_email: "sarah.chen@dev.org",
    job_title: "Staff Frontend Architect",
    status: "Screening",
    match_score: 88,
    applied_at: "1 day ago",
    skills: ["Next.js", "GraphQL", "Tailwind CSS"],
  },
  {
    id: "app-3",
    candidate_name: "David Miller",
    candidate_email: "dmiller@cloud.com",
    job_title: "Lead DevOps Specialist",
    status: "Interview",
    match_score: 96,
    applied_at: "3 days ago",
    skills: ["AWS", "Docker", "Kubernetes", "Terraform"],
  },
  {
    id: "app-4",
    candidate_name: "Elena Rostova",
    candidate_email: "elena@ai.labs",
    job_title: "Senior Full Stack Engineer",
    status: "Offer",
    match_score: 92,
    applied_at: "5 days ago",
    skills: ["Python", "React", "FastAPI"],
  }
];

const STAGES = ["Applied", "Screening", "Interview", "Offer", "Hired"] as const;

export function ATSKanbanBoard() {
  const [candidates, setCandidates] = useState<CandidateApplication[]>(mockApplications);

  const moveCandidate = (id: string, direction: "next" | "prev") => {
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const currentIndex = STAGES.indexOf(c.status as any);
        if (currentIndex === -1) return c;
        
        const newIndex = direction === "next" ? currentIndex + 1 : currentIndex - 1;
        if (newIndex < 0 || newIndex >= STAGES.length) return c;

        const newStatus = STAGES[newIndex];
        showSuccess(`Moved ${c.candidate_name} to ${newStatus}`);
        return { ...c, status: newStatus as any };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <span>Candidate Pipeline Kanban</span>
            <Badge variant="outline" className="text-blue-400 border-blue-500/30 bg-blue-500/10">
              Live Drag & Match
            </Badge>
          </h2>
          <p className="text-sm text-slate-400">
            Automated screening, AI resume matching scores, and real-time candidate stage updates.
          </p>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {STAGES.map((stage) => {
          const stageCandidates = candidates.filter((c) => c.status === stage);
          return (
            <div
              key={stage}
              className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 min-w-[260px] flex flex-col"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
                <span className="font-semibold text-sm text-slate-200">{stage}</span>
                <Badge variant="secondary" className="bg-slate-800 text-slate-300 font-mono text-xs">
                  {stageCandidates.length}
                </Badge>
              </div>

              {/* Column Cards */}
              <div className="space-y-3 flex-1">
                {stageCandidates.length === 0 ? (
                  <div className="h-32 border border-dashed border-slate-800 rounded-xl flex items-center justify-center text-xs text-slate-500">
                    No candidates
                  </div>
                ) : (
                  stageCandidates.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 hover:border-slate-700 transition-all shadow-lg"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-slate-100 text-sm">{candidate.candidate_name}</h4>
                          <p className="text-xs text-slate-400">{candidate.job_title}</p>
                        </div>
                        {candidate.match_score && (
                          <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                            <Sparkles className="h-3 w-3" />
                            {candidate.match_score}% Match
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {candidate.skills?.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-[10px] text-slate-300 rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-900">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {candidate.applied_at}
                        </span>
                        <div className="flex items-center gap-1">
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-6 w-6 text-slate-400 hover:text-white"
                            onClick={() => moveCandidate(candidate.id, "prev")}
                            disabled={STAGES.indexOf(stage) === 0}
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="h-6 w-6 text-slate-400 hover:text-white"
                            onClick={() => moveCandidate(candidate.id, "next")}
                            disabled={STAGES.indexOf(stage) === STAGES.length - 1}
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ATSKanbanBoard;