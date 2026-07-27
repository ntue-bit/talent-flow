"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Sparkles, CheckCircle2, AlertTriangle, BrainCircuit, UserCheck, DollarSign, Clock, Briefcase } from "lucide-react";

interface CandidateMatchProps {
  candidateName: string;
  candidateRole: string;
  matchScore: number;
  skillsOverlap: { name: string; matched: boolean }[];
  experienceYears: number;
  requiredExperience: number;
  salaryExpectation: number;
  offeredSalaryMax: number;
  aiSummary: string;
}

export function CandidateMatchScoring({
  candidateName = "Alex Morgan",
  candidateRole = "Senior Full Stack Engineer",
  matchScore = 94,
  skillsOverlap = [
    { name: "React", matched: true },
    { name: "TypeScript", matched: true },
    { name: "Node.js", matched: true },
    { name: "PostgreSQL", matched: true },
    { name: "GraphQL", matched: false },
    { name: "AWS", matched: true },
  ],
  experienceYears = 6,
  requiredExperience = 5,
  salaryExpectation = 155000,
  offeredSalaryMax = 170000,
  aiSummary = "Candidate possesses exceptionally strong alignment with the technical stack. Exceeds minimum experience requirements and falls well within target compensation budget.",
}: Partial<CandidateMatchProps>) {
  const matchedSkillsCount = skillsOverlap.filter((s) => s.matched).length;
  const skillsScore = Math.round((matchedSkillsCount / skillsOverlap.length) * 100);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          size="sm"
          variant="outline"
          className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold gap-1.5"
        >
          <Sparkles className="h-3.5 w-3.5" />
          AI Match: {matchScore}%
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 max-w-xl p-6">
        <DialogHeader>
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
                <BrainCircuit className="h-5 w-5 text-indigo-400" />
                AI Fit & Match Breakdown
              </DialogTitle>
              <p className="text-xs text-slate-400 mt-1">
                Deep semantic analysis for {candidateName} ({candidateRole})
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-emerald-400">{matchScore}%</span>
              <span className="block text-[10px] uppercase text-slate-500 font-bold">Overall Match</span>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          {/* AI Executive Summary Card */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-950/60 to-slate-950 border border-indigo-500/20 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-400">
              <Sparkles className="h-4 w-4" /> AI Candidate Assessment
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{aiSummary}</p>
          </div>

          {/* Breakdown Score Bars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Skills Overlap</span>
                <span className="font-bold text-emerald-400">{skillsScore}%</span>
              </div>
              <Progress value={skillsScore} className="h-2 bg-slate-800" />
              <p className="text-[11px] text-slate-500">
                {matchedSkillsCount} of {skillsOverlap.length} key required skills verified
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400 font-medium">Experience Fit</span>
                <span className="font-bold text-blue-400">100%</span>
              </div>
              <Progress value={100} className="h-2 bg-slate-800" />
              <p className="text-[11px] text-slate-500">
                {experienceYears} yrs experience (Min: {requiredExperience} yrs)
              </p>
            </div>
          </div>

          {/* Skills Checklist */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">
              Technical Skill Mapping
            </label>
            <div className="flex flex-wrap gap-2">
              {skillsOverlap.map((skill) => (
                <Badge
                  key={skill.name}
                  variant="outline"
                  className={`text-xs py-1 px-2.5 flex items-center gap-1.5 ${
                    skill.matched
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-slate-800/40 border-slate-700 text-slate-500 line-through"
                  }`}
                >
                  {skill.matched ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" />
                  )}
                  {skill.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Salary & Budget Alignment */}
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-400" />
              <div>
                <span className="font-semibold text-white">Compensation Alignment</span>
                <span className="block text-slate-400 text-[11px]">
                  Candidate Expectation: ${salaryExpectation.toLocaleString()}
                </span>
              </div>
            </div>
            <Badge className="bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
              Within Budget
            </Badge>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default CandidateMatchScoring;