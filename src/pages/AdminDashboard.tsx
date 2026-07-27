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
import { toast } from "@/hooks/use-toast";
import { ModerationQueue } from "@/components/admin/ModerationQueue";
import { MonetizationAnalytics } from "@/components/admin/MonetizationAnalytics";
import { RBACDashboard } from "@/components/admin/RBACDashboard";
import { Users, Briefcase, FileText, Shield, DollarSign, ShieldAlert, Key } from "lucide-react";

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<"overview" | "moderation" | "monetization" | "rbac">("overview");

  const [users, setUsers] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role !== "admin") {
      navigate("/unauthorized");
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const { data: userData } = await supabase.from("users").select("*");
        setUsers(userData || []);

        const { data: jobData } = await supabase.from("jobs").select("*");
        setJobs(jobData || []);

        const { data: appData } = await supabase.from("applications").select("*");
        setApplications(appData || []);
      } catch (error: any) {
        toast({ title: "Error loading admin data", description: error.message, variant: "destructive" });
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [user]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1 space-y-8">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-red-500/10 text-red-400 border-red-500/20">
                System Administrator
              </Badge>
              <span className="text-slate-500 text-xs">• Global Audit & Moderation</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white mt-1">
              Admin Control Center
            </h1>
            <p className="text-slate-400 text-sm">
              Manage platform users, job content moderation queues, monetization revenue, and RBAC matrix.
            </p>
          </div>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
          <Button
            variant={activeSection === "overview" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveSection("overview")}
            className="text-xs gap-2"
          >
            <Users className="h-3.5 w-3.5" /> Platform Overview
          </Button>
          <Button
            variant={activeSection === "moderation" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveSection("moderation")}
            className="text-xs gap-2"
          >
            <ShieldAlert className="h-3.5 w-3.5" /> Moderation Queue
          </Button>
          <Button
            variant={activeSection === "monetization" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveSection("monetization")}
            className="text-xs gap-2"
          >
            <DollarSign className="h-3.5 w-3.5" /> Revenue & Billing
          </Button>
          <Button
            variant={activeSection === "rbac" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setActiveSection("rbac")}
            className="text-xs gap-2"
          >
            <Key className="h-3.5 w-3.5" /> RBAC Matrix
          </Button>
        </div>

        {/* Tab 1: Overview */}
        {activeSection === "overview" && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="bg-slate-900/60 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold text-slate-400 uppercase">Total Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-black text-white">{users.length}</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/60 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold text-slate-400 uppercase">Total Job Postings</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-black text-white">{jobs.length}</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/60 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold text-slate-400 uppercase">Submitted Applications</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-black text-white">{applications.length}</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-900/60 border-slate-800">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-bold text-white">Platform Users</CardTitle>
                <Button size="sm" variant="outline" onClick={() => navigate("/admin/users")}>
                  Manage All Users
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-slate-800">
                      <TableHead className="text-slate-400">User</TableHead>
                      <TableHead className="text-slate-400">Email</TableHead>
                      <TableHead className="text-slate-400">Role</TableHead>
                      <TableHead className="text-slate-400">Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.slice(0, 5).map((u) => (
                      <TableRow key={u.id} className="border-slate-800/60">
                        <TableCell className="font-semibold text-white">{u.full_name || u.email}</TableCell>
                        <TableCell className="text-slate-400">{u.email}</TableCell>
                        <TableCell>
                          <Badge variant={u.role === "admin" ? "destructive" : "outline"} className="capitalize">
                            {u.role || "candidate"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-slate-500 text-xs">
                          {new Date(u.created_at).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tab 2: Moderation Queue */}
        {activeSection === "moderation" && <ModerationQueue />}

        {/* Tab 3: Revenue & Monetization Analytics */}
        {activeSection === "monetization" && <MonetizationAnalytics />}

        {/* Tab 4: RBAC Matrix */}
        {activeSection === "rbac" && <RBACDashboard />}
      </main>

      <Footer />
    </div>
  );
}