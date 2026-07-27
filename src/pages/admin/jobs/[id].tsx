"use client";

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import type { Job } from "@/types";

export default function AdminJobEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [jobData, setJobData] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.role !== "admin") {
      navigate("/unauthorized");
      return;
    }

    const fetchJob = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from("jobs")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setJobData(data as Job);
      } catch (error) {
        console.error("Error fetching job:", error);
        toast({
          title: "Error loading job",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id, user, navigate]);

  const handleStatusChange = async (newStatus: boolean) => {
    if (!jobData) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("jobs")
        .update({ is_active: newStatus })
        .eq("id", jobData.id);

      if (error) throw error;
      
      setJobData((prev: Job | null) => prev ? { ...prev, is_active: newStatus } : null);
      toast({
        title: "Job updated",
        description: `Job ${newStatus ? "activated" : "deactivated"} successfully`,
      });
    } catch (error) {
      toast({
        title: "Failed to update job",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!jobData) return;
    
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    
    try {
      const { error } = await supabase
        .from("jobs")
        .delete()
        .eq("id", jobData.id);

      if (error) throw error;
      
      toast({
        title: "Job deleted",
        description: "Job has been deleted successfully",
      });
      navigate("/admin");
    } catch (error) {
      toast({
        title: "Failed to delete job",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!jobData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Job Not Found</h2>
          <Button onClick={() => navigate("/admin")} className="mt-4">
            Back to Admin
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate("/admin")}
        className="flex items-center gap-2 mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Admin
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Edit Job: {jobData.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Job Title</label>
              <Input
                value={jobData.title}
                onChange={(e) => setJobData((prev: Job | null) => prev ? { ...prev, title: e.target.value } : null)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Location</label>
              <Input
                value={jobData.location}
                onChange={(e) => setJobData((prev: Job | null) => prev ? { ...prev, location: e.target.value } : null)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Job Type</label>
              <Select
                value={jobData.job_type}
                onValueChange={(value) => setJobData((prev: Job | null) => prev ? { ...prev, job_type: value as any } : null)}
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
            <div>
              <label className="text-sm font-medium text-muted-foreground">Experience Level</label>
              <Select
                value={jobData.experience_level}
                onValueChange={(value) => setJobData((prev: Job | null) => prev ? { ...prev, experience_level: value as any } : null)}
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Min Salary</label>
              <Input
                type="number"
                value={jobData.salary_min}
                onChange={(e) => setJobData((prev: Job | null) => prev ? { ...prev, salary_min: parseInt(e.target.value) } : null)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Max Salary</label>
              <Input
                type="number"
                value={jobData.salary_max}
                onChange={(e) => setJobData((prev: Job | null) => prev ? { ...prev, salary_max: parseInt(e.target.value) } : null)}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Currency</label>
              <Input
                value={jobData.currency}
                onChange={(e) => setJobData((prev: Job | null) => prev ? { ...prev, currency: e.target.value } : null)}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Status</label>
            <div className="flex items-center gap-4 mt-2">
              <Badge variant={jobData.is_active ? "default" : "secondary"}>
                {jobData.is_active ? "Active" : "Inactive"}
              </Badge>
              <Button
                variant="outline"
                onClick={() => handleStatusChange(!jobData.is_active)}
                disabled={isSaving}
              >
                {isSaving ? "Updating..." : jobData.is_active ? "Deactivate" : "Activate"}
              </Button>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isSaving}
            >
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Job
            </Button>
            <Button
              variant="default"
              onClick={() => navigate("/admin")}
              disabled={isSaving}
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}