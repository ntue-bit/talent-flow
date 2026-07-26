"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { SalaryRangeSlider } from "@/utils/salaryRangeSlider";
import { Button } from "@/components/ui/Button";
import { showSuccess, showError } from "@/utils/toast";
import type { Job } from "@/types";

export function JobSearchPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 300000]);
  const [jobTypeFilter, setJobTypeFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("is_active", true)
        .gte("salary_min", salaryRange[0])
        .lte("salary_max", salaryRange[1])
        .order("created_at", { ascending: false });

      if (error) throw error;
      setJobs((data as Job[]) || []);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      showError("Failed to load jobs");
    } finally {
      setLoading(false);
    }
  }

  const handleQuickApply = async (jobId: string) => {
    if (!user) {
      showError("Please sign in to apply");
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

  const filteredJobs = jobs.filter((job) => {
    const typeMatch = jobTypeFilter === "all" || job.job_type === jobTypeFilter;
    const locationMatch =
      locationFilter === "all" || job.location === locationFilter;
    return typeMatch && locationMatch;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-slate-400">Loading jobs...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold text-white mb-2">Find Your Next Role</h1>
      <p className="text-slate-400 mb-8">
        Discover opportunities that match your skills and ambitions.
      </p>

      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-semibold text-white mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <Label className="text-sm text-slate-400 mb-2 block">
              Salary Range
            </Label>
            <SalaryRangeSlider
              min={0}
              max={300000}
              step={5000}
              defaultValue={[0, 300000]}
              onChange={setSalaryRange}
            />
          </div>
          <div>
            <Label className="text-sm text-slate-400 mb-2 block">Job Type</Label>
            <select
              value={jobTypeFilter}
              onChange={(e) => setJobTypeFilter(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="full-time">Full-Time</option>
              <option value="part-time">Part-Time</option>
              <option value="contract">Contract</option>
              <option value="freelance">Freelance</option>
            </select>
          </div>
          <div>
            <Label className="text-sm text-slate-400 mb-2 block">Location</Label>
            <input
              type="text"
              placeholder="e.g. San Francisco"
              value={locationFilter === "all" ? "" : locationFilter}
              onChange={(e) =>
                setLocationFilter(e.target.value || "all")
              }
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {filteredJobs.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            No jobs match your current filters.
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white">
                    {job.title}
                  </h3>
                  <p className="text-slate-400 mt-1">
                    {job.employer_name || "Unknown Company"} • {job.location}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-xs font-medium">
                      {job.job_type}
                    </span>
                    <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-medium">
                      {job.experience_level}
                    </span>
                    {job.skills?.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-semibold text-white">
                    ${job.salary_min?.toLocaleString()} - $
                    {job.salary_max?.toLocaleString()}
                  </p>
                  <p className="text-sm text-slate-400">{job.pay_period}</p>
                  <Button
                    variant="default"
                    size="sm"
                    className="mt-3"
                    onClick={() => handleQuickApply(job.id)}
                  >
                    Quick Apply
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default JobSearchPage;