"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { useNavigate } from "react-router-dom";
import type { Job } from "@/types";

interface JobFormProps {
  mode: "create" | "edit";
  jobId?: string;
  onSubmit?: (jobData: Job) => void;
}

export function EmployerJobForm({ mode, jobId, onSubmit }: JobFormProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Job>({
    id: "",
    employer_id: "",
    title: "",
    description: "",
    location: "",
    job_type: "full-time",
    experience_level: "entry",
    salary_min: 0,
    salary_max: 0,
    currency: "USD",
    pay_period: "yearly",
    is_salary_negotiable: false,
    skills: [],
    benefits: [],
    is_featured: false,
    is_active: true,
    expires_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  useEffect(() => {
    if (mode === "edit" && jobId) {
      const fetchJob = async () => {
        const { data, error } = await supabase
          .from("jobs")
          .select("*")
          .eq("id", jobId)
          .single();

        if (error) {
          console.error("Error loading job:", error);
        } else if (data) {
          setFormData(data as Job);
        }
      };
      fetchJob();
    }
  }, [mode, jobId]);

  const handleChange = (field: keyof Job, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      setFormData((prev) => ({ ...prev, expires_at: date.toISOString() }));
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      alert("Please sign in to submit");
      return;
    }

    try {
      let query;
      if (mode === "create") {
        const { id, ...dataToInsert } = formData;
        query = supabase.from("jobs").insert({
          ...dataToInsert,
          employer_id: user.id,
        });
      } else {
        query = supabase.from("jobs").update(formData).eq("id", jobId);
      }

      const { error } = await query;
      if (error) {
        console.error("Error saving job:", error);
        alert("Failed to save job");
        return;
      }

      if (onSubmit) {
        onSubmit(formData);
      }
      navigate("/employer/jobs");
    } catch (error) {
      console.error("Submit error:", error);
      alert("Submission failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h2 className="text-2xl font-bold">
        Job {mode === "create" ? "Creation" : "Editing"}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Job Title */}
        <div>
          <label className="block text-sm font-medium mb-1">Job Title</label>
          <Input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="e.g., Senior Software Engineer"
            className="w-full"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <Input
            type="text"
            value={formData.description}
            onChange={(e) => handleChange("description", e.target.value)}
            placeholder="Job description..."
            className="w-full"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium mb-1">Location</label>
          <Input
            type="text"
            value={formData.location}
            onChange={(e) => handleChange("location", e.target.value)}
            placeholder="e.g., San Francisco, CA"
            className="w-full"
          />
        </div>

        {/* Job Type */}
        <div>
          <label className="block text-sm font-medium mb-1">Job Type</label>
          <Select
            value={formData.job_type}
            onValueChange={(value) => handleChange("job_type", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select job type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="full-time">Full-time</SelectItem>
              <SelectItem value="part-time">Part-time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="freelance">Freelance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Experience Level */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Experience Level
          </label>
          <Select
            value={formData.experience_level}
            onValueChange={(value) => handleChange("experience_level", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="entry">Entry</SelectItem>
              <SelectItem value="id">Mid</SelectItem>
              <SelectItem value="senior">Senior</SelectItem>
              <SelectItem value="executive">Executive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Salary Range */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Min Salary</label>
            <Input
              type="number"
              value={formData.salary_min}
              onChange={(e) => handleChange("salary_min", parseInt(e.target.value) || 0)}
              placeholder="Minimum salary"
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Max Salary</label>
            <Input
              type="number"
              value={formData.salary_max}
              onChange={(e) => handleChange("salary_max", parseInt(e.target.value) || 0)}
              placeholder="Maximum salary"
              className="w-full"
            />
          </div>
        </div>

        {/* Currency */}
        <div>
          <label className="block text-sm font-medium mb-1">Currency</label>
          <Select
            value={formData.currency}
            onValueChange={(value) => handleChange("currency", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">USD</SelectItem>
              <SelectItem value="EUR">EUR</SelectItem>
              <SelectItem value="GBP">GBP</SelectItem>
              <SelectItem value="CAD">CAD</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Pay Period */}
        <div>
          <label className="block text-sm font-medium mb-1">Pay Period</label>
          <Select
            value={formData.pay_period}
            onValueChange={(value) => handleChange("pay_period", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select pay period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yearly">Yearly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="hourly">Hourly</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Salary Negotiable */}
        <div className="flex items-center mb-4 col-span-2">
          <input
            type="checkbox"
            checked={formData.is_salary_negotiable}
            onChange={(e) => handleChange("is_salary_negotiable", e.target.checked)}
            className="w-4 h-4 mr-2"
          />
          <label className="text-sm">Salary is negotiable</label>
        </div>

        {/* Skills */}
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">
            Skills (comma-separated)
          </label>
          <Input
            type="text"
            value={formData.skills?.join(", ") || ""}
            onChange={(e) => {
              const newSkills = e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter((s) => s);
              setFormData((prev) => ({ ...prev, skills: newSkills }));
            }}
            placeholder="e.g., JavaScript, React, Node.js"
            className="w-full"
          />
        </div>

        {/* Benefits */}
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Benefits</label>
          <Input
            type="text"
            value={formData.benefits?.join(", ") || ""}
            onChange={(e) => {
              const newBenefits = e.target.value
                .split(",")
                .map((b) => b.trim())
                .filter((b) => b);
              setFormData((prev) => ({ ...prev, benefits: newBenefits }));
            }}
            placeholder="e.g., Health Insurance, 401k, PTO"
            className="w-full"
          />
        </div>

        {/* Featured Toggle */}
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            checked={formData.is_featured}
            onChange={(e) => handleChange("is_featured", e.target.checked)}
            className="w-4 h-4 mr-2"
          />
          <label className="text-sm">Feature this job</label>
        </div>

        {/* Active Toggle */}
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            checked={formData.is_active}
            onChange={(e) => handleChange("is_active", e.target.checked)}
            className="w-4 h-4 mr-2"
          />
          <label className="text-sm">Activate this job</label>
        </div>

        {/* Expiration Date */}
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1">Expiration Date</label>
          <Calendar
            mode="single"
            selected={formData.expires_at ? new Date(formData.expires_at) : undefined}
            onSelect={handleDateChange}
            initialFocus
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end col-span-2">
          <Button
            variant="default"
            size="lg"
            className="w-full"
            onClick={handleSubmit}
            disabled={!user}
          >
            {mode === "create" ? "Create Job" : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
}