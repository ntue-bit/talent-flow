"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableCell, TableBody } from "@/components/ui/table";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { supabase } from "@/integrations/supabase/client";
import { 
  Briefcase, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  Bookmark, 
  Sparkles, 
  FileText, 
  MapPin, 
  ArrowRight,
  TrendingUp,
  UserCheck
} from "lucide-react";
import type { Application, Job } from "@/types";

const STAGES = ["Applied", "Screening", "Interview", "Offer", "Hired"] as const;

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"applications" | "saved" | "interviews">("applications");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchApplications = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("applications")
          .select("*, job:jobs(*)")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setApplications((data as Application[]) || []);
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1 space-y-8">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                Candidate Dashboard
              </Badge>
              <span className="text-slate-500 text-xs">• Live Tracker</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white mt-1">
              Welcome back, {user.full_name || user.email?.split("@")[0]}
            </h1>
            <p className="text-slate-400 text-sm">
              Track active role applications, scheduled interviews, and AI resume match performance.
            </p>
          </div>

          <Button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold gap-2 shadow-lg shadow-blue-600/20"
          >
            <Briefcase className="h-4 w-4" /> Explore New Jobs
          </Button>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Submitted Apps</p>
                  <h3 className="text-3xl font-black text-white mt-1">{applications.length}</h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <FileText className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">In Screening</p>
                  <h3 className="text-3xl font-black text-indigo-400 mt-1">
                    {applications.filter((a) => a.status === "Screening" || a.status === "Applied").length}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Clock className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">Interviews</p>
                  <h3 className="text-3xl font-black text-emerald-400 mt-1">
                    {applications.filter((a) => a.status === "Interview").length}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Calendar className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-400">CV AI Score</p>
                  <h3 className="text-3xl font-black text-amber-400 mt-1">94%</h3>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Button
            variant={activeTab === "applications" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("applications")}
            className="text-xs gap-2"
          >
            <Briefcase className="h-3.5 w-3.5" /> My Applications ({applications.length})
          </Button>
          <Button
            variant={activeTab === "saved" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("saved")}
            className="text-xs gap-2"
          >
            <Bookmark className="h-3.5 w-3.5" /> Bookmarked Jobs
          </Button>
          <Button
            variant={activeTab === "interviews" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveTab("interviews")}
            className="text-xs gap-2"
          >
            <Calendar className="h-3.5 w-3.5" /> Interview Schedule
          </Button>
        </div>

        {/* Tab Content 1: Applications Feed with Stage Steppers */}
        {activeTab === "applications" && (
          <div className="space-y-4">
            {loading ? (
              <div className="py-12 text-center text-slate-400">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2" />
                Loading your application history...
              </div>
            ) : applications.length === 0 ? (
              <Card className="bg-slate-900/40 border-slate-800 text-center py-12 p-6">
                <CardContent className="space-y-3">
                  <Briefcase className="h-10 w-10 text-slate-600 mx-auto" />
                  <h3 className="text-lg font-semibold text-white">No applications submitted yet</h3>
                  <p className="text-sm text-slate-400 max-w-sm mx-auto">
                    Start exploring active engineering and executive job listings to apply in 1-click.
                  </p>
                  <Button onClick={() => navigate("/")} className="bg-blue-600 text-white mt-2">
                    Browse Job Listings
                  </Button>
                </CardContent>
              </Card>
            ) : (
              applications.map((app) => {
                const currentStageIdx = STAGES.indexOf((app.status as any) || "Applied");
                return (
                  <Card key={app.id} className="bg-slate-900/60 border-slate-800 p-6 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">{app.job?.title || "Software Position"}</h3>
                        <p className="text-sm text-slate-400 flex items-center gap-2 mt-1">
                          <span>{app.job?.employer_name || "Tech Employer"}</span>
                          <span>•</span>
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          <span>{app.job?.location || "Remote"}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 py-1 px-3">
                          Status: {app.status || "Applied"}
                        </Badge>
                        <span className="text-xs text-slate-500">
                          Applied {new Date(app.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Stepper Pipeline */}
                    <div className="pt-2">
                      <div className="grid grid-cols-5 gap-2 text-center">
                        {STAGES.map((stage, idx) => {
                          const isPassed = idx <= (currentStageIdx === -1 ? 0 : currentStageIdx);
                          const isCurrent = idx === currentStageIdx;
                          return (
                            <div key={stage} className="space-y-1.5">
                              <div
                                className={`h-2 rounded-full transition-colors ${
                                  isPassed
                                    ? "bg-blue-500 shadow-sm shadow-blue-500/50"
                                    : "bg-slate-800"
                                }`}
                              />
                              <span
                                className={`block text-[11px] font-medium ${
                                  isCurrent
                                    ? "text-blue-400 font-bold"
                                    : isPassed
                                    ? "text-slate-300"
                                    : "text-slate-600"
                                }`}
                              >
                                {stage}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </Card>
                );
              })
            )}
          </div>
        )}

        {/* Tab Content 2: Bookmarked Jobs */}
        {activeTab === "saved" && (
          <Card className="bg-slate-900/60 border-slate-800 p-8 text-center space-y-3">
            <Bookmark className="h-10 w-10 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-white">Your Bookmarked Positions</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Save interesting job openings while browsing to easily compare salaries and requirements later.
            </p>
            <Button variant="outline" onClick={() => navigate("/")} className="border-slate-700">
              Go to Job Search
            </Button>
          </Card>
        )}

        {/* Tab Content 3: Interview Schedule */}
        {activeTab === "interviews" && (
          <Card className="bg-slate-900/60 border-slate-800 p-8 text-center space-y-3">
            <Calendar className="h-10 w-10 text-emerald-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Upcoming Interview Rounds</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              No interviews scheduled for today. When employers invite you for screening calls, calendar invitations will appear here.
            </p>
          </Card>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;