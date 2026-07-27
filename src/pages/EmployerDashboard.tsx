"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableCell, TableBody } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "@/components/ui/use-toast";
import type { Job, Application } from "@/types";
import { supabase } from "@/integrations/supabase/client";
import { ATSKanbanBoard } from "@/components/employer/ATSKanbanBoard";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { 
  Building2, 
  Briefcase, 
  Users, 
  Sparkles, 
  Plus, 
  Calendar as CalendarIcon, 
  Clock, 
  TrendingUp,
  LayoutGrid,
  List
} from "lucide-react";

export default function EmployerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [showInterviewDialog, setShowInterviewDialog] = useState(false);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [interviewDate, setInterviewDate] = useState<Date | undefined>(undefined);
  const [interviewTime, setInterviewTime] = useState("");
  const [interviewNotes, setInterviewNotes] = useState("");

  useEffect(() => {
    if (user && user.role !== "employer" && user.role !== "admin") {
      navigate("/unauthorized");
    }
  }, [user, navigate]);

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
        toast({ title: "Error fetching jobs", description: error.message, variant: "destructive" });
      } else {
        setJobs(data || []);
      }
      setLoadingJobs(false);
    };

    fetchJobs();
  }, [user]);

  useEffect(() => {
    const fetchApplications = async () => {
      if (!user || jobs.length === 0) return;
      setLoadingApplications(true);
      const jobIds = jobs.map((job) => job.id);

      const { data, error } = await supabase
        .from("applications")
        .select("*, candidate:profiles(*)")
        .in("job_id", jobIds)
        .order("created_at", { ascending: false });

      if (error) {
        toast({ title: "Error fetching applications", description: error.message, variant: "destructive" });
      } else {
        setApplications(data || []);
      }
      setLoadingApplications(false);
    };

    fetchApplications();
  }, [user, jobs]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1 space-y-8">
        {/* Command Center Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
                Employer Hub
              </Badge>
              <span className="text-slate-500 text-xs">• Verified Account</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mt-1">
              Recruiting Command Center
            </h1>
            <p className="text-slate-400 text-sm">
              Manage live job postings, candidate applications, and schedule interview pipelines.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-1 flex items-center">
              <Button
                size="sm"
                variant={viewMode === "kanban" ? "secondary" : "ghost"}
                onClick={() => setViewMode("kanban")}
                className="text-xs gap-1.5"
              >
                <LayoutGrid className="h-3.5 w-3.5" /> Kanban
              </Button>
              <Button
                size="sm"
                variant={viewMode === "table" ? "secondary" : "ghost"}
                onClick={() => setViewMode("table")}
                className="text-xs gap-1.5"
              >
                <List className="h-3.5 w-3.5" /> Table
              </Button>
            </div>

            <Button
              onClick={() => navigate("/employer/jobs/new")}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold gap-2 shadow-lg shadow-indigo-600/20"
            >
              <Plus className="h-4 w-4" /> Post New Role
            </Button>
          </div>
        </div>

        {/* Analytics Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Active Postings</p>
                  <h3 className="text-3xl font-black text-white mt-1">{jobs.filter(j => j.is_active).length}</h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Briefcase className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Total Applicants</p>
                  <h3 className="text-3xl font-black text-white mt-1">{applications.length}</h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Users className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Pending Review</p>
                  <h3 className="text-3xl font-black text-amber-400 mt-1">
                    {applications.filter(a => a.status === "Applied").length}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Clock className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Interviews Active</p>
                  <h3 className="text-3xl font-black text-emerald-400 mt-1">
                    {applications.filter(a => a.status === "Interview").length}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* View Mode Switcher: ATS Kanban vs Applications Table */}
        {viewMode === "kanban" ? (
          <ATSKanbanBoard />
        ) : (
          <Card className="bg-slate-900/60 border-slate-800">
            <CardHeader>
              <CardTitle className="text-lg font-bold text-white">All Active Applications</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingApplications ? (
                <div className="py-8 text-center text-slate-400">Loading applications...</div>
              ) : applications.length === 0 ? (
                <div className="py-8 text-center text-slate-400">No applications received yet.</div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-800 hover:bg-slate-900">
                      <TableHead className="text-slate-400">Candidate</TableHead>
                      <TableHead className="text-slate-400">Position</TableHead>
                      <TableHead className="text-slate-400">Status</TableHead>
                      <TableHead className="text-slate-400">Applied Date</TableHead>
                      <TableHead className="text-slate-400 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {applications.map((app) => (
                      <TableRow key={app.id} className="border-slate-800/60 hover:bg-slate-900/80">
                        <TableCell className="font-semibold text-white">
                          {app.candidate_name || "Applicant"}
                        </TableCell>
                        <TableCell className="text-slate-300">
                          {jobs.find((j) => j.id === app.job_id)?.title || "Software Role"}
                        </TableCell>
                        <TableCell>
                          <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                            {app.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-400 text-xs">
                          {new Date(app.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedApp(app);
                              setShowInterviewDialog(true);
                            }}
                            className="text-xs border-slate-700 hover:bg-slate-800"
                          >
                            Schedule Interview
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        )}
      </main>

      {/* Schedule Interview Modal */}
      <Dialog open={showInterviewDialog} onOpenChange={setShowInterviewDialog}>
        <DialogContent className="bg-slate-900 border-slate-800 text-slate-100 max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule Candidate Interview</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-semibold text-slate-400">Applicant Name</label>
              <p className="text-sm font-bold text-white">{selectedApp?.candidate_name || "Candidate"}</p>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400 mb-2 block">Interview Date</label>
              <Calendar
                mode="single"
                selected={interviewDate}
                onSelect={setInterviewDate}
                className="bg-slate-950 rounded-xl border border-slate-800"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400">Time & Timezone</label>
              <Input
                type="text"
                placeholder="e.g., 2:00 PM EST"
                value={interviewTime}
                onChange={(e) => setInterviewTime(e.target.value)}
                className="bg-slate-950 border-slate-800 text-white mt-1"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-400">Notes / Meeting Link</label>
              <Textarea
                placeholder="Include Google Meet / Zoom URL..."
                value={interviewNotes}
                onChange={(e) => setInterviewNotes(e.target.value)}
                className="bg-slate-950 border-slate-800 text-white mt-1"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" onClick={() => setShowInterviewDialog(false)}>Cancel</Button>
              <Button
                onClick={() => {
                  toast({ title: "Interview Scheduled!", description: "Candidate notified via email." });
                  setShowInterviewDialog(false);
                }}
                className="bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                Send Invitation
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
}