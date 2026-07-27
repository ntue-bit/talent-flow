"use client";

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { showSuccess, showError } from "@/utils/toast";
import { 
  Building2, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Clock, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  Bookmark,
  Share2,
  ShieldCheck
} from "lucide-react";
import type { Job } from "@/types";

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchJobDetail = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("jobs")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setJob(data as Job);
      } catch (error) {
        console.error("Error loading job:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobDetail();
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      showError("Please sign in to apply");
      navigate("/login");
      return;
    }
    if (!job) return;

    try {
      const { error } = await supabase.from("applications").insert({
        user_id: user.id,
        job_id: job.id,
        status: "Applied",
      });

      if (error) throw error;
      setApplied(true);
      showSuccess("Application submitted successfully!");
    } catch (error) {
      showError("Failed to submit application");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between">
        <Header />
        <div className="text-center py-20 space-y-4">
          <h2 className="text-2xl font-bold">Job Opening Not Found</h2>
          <Button onClick={() => navigate("/")}>Return to Job Feed</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1 max-w-4xl space-y-8">
        <Button variant="ghost" onClick={() => navigate(-1)} className="text-slate-400 hover:text-white gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Search Results
        </Button>

        {/* Hero Card Header */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center font-bold text-2xl text-white shadow-xl">
                {job.employer_name?.charAt(0) || "C"}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-white">{job.title}</h1>
                <p className="text-slate-400 text-sm flex items-center gap-2 mt-1">
                  <Building2 className="h-4 w-4 text-slate-500" />
                  {job.employer_name || "Enterprise Client"}
                  <span>•</span>
                  <MapPin className="h-4 w-4 text-slate-500" />
                  {job.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                size="lg"
                onClick={handleApply}
                disabled={applied}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl px-8 shadow-lg shadow-blue-600/25"
              >
                {applied ? "Application Sent!" : "Apply Now"}
              </Button>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Salary Target</span>
              <span className="font-extrabold text-white text-sm">
                ${job.salary_min?.toLocaleString()} - ${job.salary_max?.toLocaleString()}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Employment Type</span>
              <span className="font-extrabold text-white text-sm capitalize">{job.job_type}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Experience Level</span>
              <span className="font-extrabold text-white text-sm capitalize">{job.experience_level}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block">Verification</span>
              <span className="font-extrabold text-emerald-400 text-sm flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" /> Verified Role
              </span>
            </div>
          </div>
        </div>

        {/* Role Description */}
        <Card className="bg-slate-900/60 border-slate-800 p-8 space-y-6">
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Role Overview & Responsibilities</h3>
            <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white mb-3">Required Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills?.map((skill) => (
                <Badge key={skill} className="bg-slate-950 border-slate-800 text-slate-200 text-xs py-1 px-3">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
}