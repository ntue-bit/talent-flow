"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";
import { useNavigate } from "react-router-dom";
import type { Job } from "@/types";
import { SalaryRangeSlider } from "@/utils/salaryRangeSlider";
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Sparkles, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  Filter, 
  Bookmark,
  CheckCircle2,
  SlidersHorizontal,
  ArrowRight
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CVUploadModal } from "./CVUploadModal";

export function JobSearchPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 300000]);
  const [jobTypeFilter, setJobTypeFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setJobs((data as Job[]) || []);
      setFilteredJobs((data as Job[]) || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      showError("Failed to load active jobs");
    } finally {
      setLoading(false);
    }
  }

  const handleQuickApply = async (jobId: string) => {
    if (!user) {
      showError("Please sign in to submit your application");
      navigate("/login");
      return;
    }

    try {
      const { error } = await supabase.from("applications").insert({
        user_id: user.id,
        job_id: jobId,
        status: "Applied",
      });

      if (error) throw error;
      showSuccess("Application submitted successfully!");
      fetchJobs();
    } catch (error) {
      console.error("Apply error:", error);
      showError("Failed to submit application");
    }
  };

  const toggleSaveJob = (jobId: string) => {
    if (savedJobIds.includes(jobId)) {
      setSavedJobIds(savedJobIds.filter((id) => id !== jobId));
      showSuccess("Job removed from saved list");
    } else {
      setSavedJobIds([...savedJobIds, jobId]);
      showSuccess("Job saved to your bookmarks");
    }
  };

  useEffect(() => {
    const filtered = jobs.filter((job) => {
      const matchesSearch = 
        !searchQuery || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills?.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesJobType = jobTypeFilter === "all" || job.job_type === jobTypeFilter;
      const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesSalary = (job.salary_min >= salaryRange[0]) && (job.salary_max <= salaryRange[1]);

      return matchesSearch && matchesJobType && matchesLocation && matchesSalary;
    });

    setFilteredJobs(filtered);
  }, [jobs, searchQuery, jobTypeFilter, locationFilter, salaryRange]);

  return (
    <div className="space-y-8">
      {/* Hero Banner Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 p-8 md:p-12 text-white shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-6">
          <Badge variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-400 gap-1.5 py-1 px-3">
            <Sparkles className="h-3.5 w-3.5" /> Next-Gen AI Job Search & Matching
          </Badge>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Discover Your Next High Impact Job Career
          </h1>
          <p className="text-slate-300 text-base md:text-lg">
            Connect directly with verified software companies, engineering teams, and enterprise product leaders hiring locally and globally.
          </p>

          {/* Quick Search Bar */}
          <div className="flex flex-col md:flex-row gap-3 bg-slate-950/80 p-2.5 rounded-2xl border border-slate-800/80 shadow-2xl">
            <div className="flex-1 flex items-center gap-2 px-3 bg-slate-900/80 rounded-xl border border-slate-800">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Job title, skill (e.g. React, Node), or company..."
                className="w-full bg-transparent py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="flex-1 flex items-center gap-2 px-3 bg-slate-900/80 rounded-xl border border-slate-800">
              <MapPin className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                placeholder="Location or Remote..."
                className="w-full bg-transparent py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <Button
              onClick={() => setIsCVModalOpen(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl flex items-center justify-center gap-2"
            >
              <Sparkles className="h-4 w-4" /> Match CV
            </Button>
          </div>
        </div>
      </div>

      {/* Main Grid: Sidebar Filters + Job List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 space-y-6 sticky top-24">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-blue-400" /> Filters
              </h3>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setLocationFilter("");
                  setJobTypeFilter("all");
                  setSalaryRange([0, 300000]);
                }}
                className="text-xs text-blue-400 hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Employment Type */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Employment Type
              </label>
              <select
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Types</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>

            {/* Salary Range Filter */}
            <div className="space-y-3">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Salary Range ($/yr)
              </label>
              <SalaryRangeSlider
                min={0}
                max={300000}
                step={10000}
                defaultValue={salaryRange}
                onChange={(range) => setSalaryRange(range)}
              />
            </div>
          </div>
        </div>

        {/* Jobs Feed */}
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Featured Opportunities
              <Badge variant="secondary" className="bg-slate-800 text-slate-300">
                {filteredJobs.length} Positions
              </Badge>
            </h2>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-400 space-y-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto" />
              <p>Scanning enterprise job openings...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center space-y-4">
              <Briefcase className="h-12 w-12 text-slate-600 mx-auto" />
              <h3 className="text-lg font-semibold text-white">No jobs match your current criteria</h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                Try widening your salary filter, clearing search keywords, or selecting 'All Types'.
              </p>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSaved = savedJobIds.includes(job.id);
              return (
                <div
                  key={job.id}
                  className="bg-slate-900/60 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-6 transition-all duration-200 hover:shadow-xl group"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-slate-800 to-slate-900 border border-slate-800 flex items-center justify-center font-bold text-white text-base shadow-inner">
                          {job.employer_name?.charAt(0) || "C"}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                            {job.title}
                          </h3>
                          <p className="text-sm text-slate-400 flex items-center gap-2">
                            <Building2 className="h-3.5 w-3.5 text-slate-500" />
                            {job.employer_name || "Enterprise Employer"}
                            <span className="text-slate-600">•</span>
                            <MapPin className="h-3.5 w-3.5 text-slate-500" />
                            {job.location}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-300 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 capitalize">
                          {job.job_type}
                        </Badge>
                        <Badge variant="outline" className="border-slate-800 text-slate-400 capitalize">
                          {job.experience_level}
                        </Badge>
                        {job.skills?.slice(0, 4).map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 bg-slate-950 border border-slate-800/80 rounded-md text-xs text-slate-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-800">
                      <div className="text-left md:text-right">
                        <span className="text-xl font-extrabold text-white">
                          ${job.salary_min?.toLocaleString()} - ${job.salary_max?.toLocaleString()}
                        </span>
                        <span className="block text-xs text-slate-500 uppercase font-medium">
                          {job.pay_period}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => toggleSaveJob(job.id)}
                          className={`rounded-xl ${isSaved ? "text-amber-400 bg-amber-400/10" : "text-slate-400 hover:text-white"}`}
                        >
                          <Bookmark className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleQuickApply(job.id)}
                          className="bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-4 shadow-lg shadow-blue-600/20"
                        >
                          Apply Now <ArrowRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <CVUploadModal isOpen={isCVModalOpen} onClose={() => setIsCVModalOpen(false)} />
    </div>
  );
}

export default JobSearchPage;