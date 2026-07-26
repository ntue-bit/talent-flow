"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableCell, TableBody } from "@/components/ui/table";
import { Icon } from "lucide-react";
import { format } from "date-fns";
import type { Job } from "@/types";
import { useRouter } from "next/navigation";

export default function EmployerJobs() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      if (!user) {
        router.push("/unauthorized");
        return;
      }
      
      setLoadingJobs(true);
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("employer_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error fetching jobs:", error);
      } else {
        setJobs(data || []);
      }
      setLoadingJobs(false);
    };

    fetchJobs();
  }, [user]);

  if (loadingJobs) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Your Jobs</h1>
        <Button 
          variant="primary" 
          size="sm" 
          onClick={() => router.push("/employer/jobs/new")}
        >
          Create Job
        </Button>
      </div>

      {jobs.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No jobs posted yet.</p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-4"
            onClick={() => router.push("/employer/jobs/new")}
          >
            Create Job
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id} className="border rounded-lg p-4">
              <CardHeader>
                <CardTitle className="text-sm font-medium">{job.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Location: {job.location} | Type: {job.job_type} | Level: {job.experience_level}
                </p>
                <p className="text-sm text-muted-foreground">
                  Salary: ${job.salary_min?.toLocaleString()} - ${job.salary_max?.toLocaleString()} {job.currency}
                </p>
                <p className="text-sm text-muted-foreground">
                  Posted: {new Date(job.created_at).toLocaleDateString()}
                </p>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="mr-2"
                  onClick={() => router.push(`/employer/jobs/${job.id}/edit`)}
                >
                  Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => router.push(`/employer/jobs/${job.id}`)}
                >
                  View Details
                </Button>
                <Button 
                  variant="destructive" 
                  size="sm" 
                  onClick={() => {
                    if (confirm('Delete this job?')) {
                      supabase.from('jobs').delete().eq('id', job.id);
                      setJobs(prev => prev.filter(j => j.id !== job.id));
                    }
                  }}
                >
                  Delete
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}