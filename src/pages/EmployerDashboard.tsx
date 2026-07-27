"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableCell, TableBody } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "@/components/ui/use-toast";
import type { Job } from "@/types";
import type { Application } from "@/types";
import { supabase } from "@/integrations/supabase/client";

export default function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [showInterviewDialog, setShowInterviewDialog] = useState(false);
  const [interviewDate, setInterviewDate] = useState<Date | null>(undefined);
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewNotes, setInterviewNotes] = useState("");

  // Check if user is employer or admin
  useEffect(() => {
    if (user) {
      if (user.role !== "employer" && user.role !== "admin") {
        navigate("/unauthorized");
      }
    }
  }, [user, navigate]);

  // Fetch jobs for employer
  useEffect(() => {
    const fetchJobs = async () => {
      if (!user) return;

      setLoadingJobs(true);
      const { data, error } = await supabase
        .from("jobs")
        .select("*")
        .eq("employer_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        toast({
          title: "Error fetching jobs",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setJobs(data || []);
      }
      setLoadingJobs(false);
    };

    fetchJobs();
  }, [user]);

  // Fetch applications for employer's jobs
  useEffect(() => {
    const fetchApplications = async () => {
      if (!user || jobs.length === 0) return;

      setLoadingApplications(true);
      const jobIds = jobs.map((job) => job.id);

      const { data, error } = await supabase
        .from("applications")
        .select("*, candidate:profiles(*)")
        .in("job_id", jobIds)
        .order("applied_at", { ascending: false });

      if (error) {
        toast({
          title: "Error fetching applications",
          description: error.message,
          variant: "destructive",
        });
      } else {
        setApplications(data || []);
      }
      setLoadingApplications(false);
    };

    fetchApplications();
  }, [user, jobs]);

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Employer Dashboard</h1>
        <p className="text-muted-foreground">
          Manage your job postings and applications
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{jobs.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{applications.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {applications.filter((a) => a.status === "Applied").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Active Jobs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {jobs.filter((j) => j.is_active).length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Jobs List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Jobs ({jobs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loadingJobs ? (
            <div className="text-center py-4">Loading jobs...</div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No jobs posted yet.</p>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => navigate("/employer/jobs/new")}
              >
                Create Job
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-lg">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {job.location} • {job.job_type}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">
                          {job.experience_level}
                        </Badge>
                        <Badge>
                          ${job.salary_min?.toLocaleString()} - $
                          {job.salary_max?.toLocaleString()}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedJob(job)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate(`/employer/jobs/${job.id}`)}
                      >
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Applications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Applications ({applications.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loadingApplications ? (
            <div className="text-center py-4">Loading applications...</div>
          ) : applications.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No applications yet.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Candidate</TableHead>
                  <TableHead>Job</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Applied</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell>
                      {application.candidate_name ||
                        application.candidate?.full_name ||
                        "Unknown"}
                    </TableCell>
                    <TableCell>
                      {jobs.find((j) => j.id === application.job_id)?.title ||
                        "Unknown Job"}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          application.status === "Applied"
                            ? "outline"
                            : application.status === "Interview"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {application.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(
                        application.applied_at || application.created_at
                      ).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedApplication(application)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Interview Scheduling Dialog */}
      <Dialog
        open={showInterviewDialog}
        onOpenChange={setShowInterviewDialog}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Interview</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Candidate</label>
              <p className="text-muted-foreground">
                {selectedApplication?.candidate_name ||
                  selectedApplication?.candidate?.full_name ||
                  "Unknown"}
              </p>
            </div>
            <div>
              <label className="text-sm font-medium">Interview Date</label>
              <Calendar
                mode="single"
                selected={interviewDate}
                onSelect={setInterviewDate}
                initialFocus
              />
            </div>
            <div>
              <label className="text-sm font-medium">Interview Time</label>
              <Input
                type="time"
                value={interviewTime}
                onChange={(e) => setInterviewTime(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Notes</label>
              <Textarea
                value={interviewNotes}
                onChange={(e) => setInterviewNotes(e.target.value)}
                placeholder="Additional notes..."
                className="w-full"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowInterviewDialog(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={async () => {
                  if (selectedApplication && interviewDate) {
                    const { error } = await supabase
                      .from("applications")
                      .update({
                        status: "Interview",
                        interview_date: interviewDate.toISOString(),
                        interview_notes: interviewNotes,
                      })
                      .eq("id", selectedApplication.id);

                    if (error) {
                      toast({
                        title: "Error scheduling interview",
                        description: error.message,
                        variant: "destructive",
                      });
                    } else {
                      toast({
                        title: "Interview scheduled",
                        description: "Interview has been scheduled successfully.",
                      });
                      setShowInterviewDialog(false);
                      setInterviewDate(null);
                      setInterviewTime("");
                      setInterviewNotes("");
                    }
                  }
                }}
              >
                Schedule
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}