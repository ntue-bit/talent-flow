"use client";

import React, { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { showSuccess, showError } from "@/utils/toast";
import { useNavigate } from "react-router-dom";
import type { Job } from "@/types";
import { SalaryRangeSlider } from "@/utils/salaryRangeSlider";

// Helper function to format salary values
const formatSalary = (value: number): string => {
  return `$${value.toLocaleString()}`;
};

export function JobSearchPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 300000]);
  const [jobTypeFilter, setJobTypeFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState<string>("all");
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  async function fetchJobs() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        from("jobs")
        select("*")
        eq("is_active", true)
        gte("salary_min", salaryRange[0])
        lte("salary_max", salaryRange[1])
        order("created_at", { ascending: false });

      if (error) throw error;
      setJobs((data as Job[]) || []);
      setFilteredJobs((data as Job[]) || []);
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

  const handleFilterChange = () => {
    const filtered = jobs.filter((job) => {
      if (jobTypeFilter!== "all" && job.job_type!== jobTypeFilter) return false;
      if (locationFilter!== "all" && job.location!== locationFilter) return false;
      return true;
    });

    setFilteredJobs(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [jobs, jobTypeFilter, locationFilter]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Find Jobs</h2>
        <Button
          variant="default"
          size="sm"
          onClick={() => navigate("/dashboard")}
        >
          My Applications
        </Button>
      </div>

      {/* Salary Range Filter */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
        <h3 className="text-lg font-semibold mb-3">Salary Range</h3>
        <div className="flex justify-between text-sm font-medium text-slate-400 mb-2">
          <span>{formatSalary(salaryRange[0])}</span>
          <span>{formatSalary(salaryRange[1])}</span>
        </div>
        <SalaryRangeSlider
          min={0}
          max={300000}
          step={5000}
          defaultValue={salaryRange}
          onChange={(range) => setSalaryRange(range)}
        />
      </div>

      {/* Location Filter */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
        <h3 className="text-lg font-semibold mb-3">Location</h3>
        <input
          type="text"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value || "all")}
          placeholder="Filter by location..."
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Job Type Filter */}
      <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
        <h3 className="text-lg font-semibold mb-3">Job Type</h3>
        <select
          value={jobTypeFilter}
          onChange={(e) => setJobTypeFilter(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Types</option>
          <option value="full-time">Full-time</option>
          <option value="part-time">Part-time</option>
          <option value="contract">Contract</option>
          <option value="freelance">Freelance</option>
        </select>
      </div>

      {/* Jobs List */}
      <div className="space-y-4">
        {loading? (
          <div className="text-center py-12 text-slate-400">Loading jobs...</div>
        ) : filteredJobs.length === 0? (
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
                    {job.employer_name || "Unknown Company"} •{" "}
                    {job.location}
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
                    ${job.salary_min?.toLocaleString()} - ${job.salary_max?.toLocaleString()}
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