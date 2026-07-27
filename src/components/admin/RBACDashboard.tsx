"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableHeader, TableRow, TableHead, TableCell, TableBody } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Lock, Users, Key } from "lucide-react";
import { showSuccess } from "@/utils/toast";

interface PermissionRule {
  key: string;
  module: string;
  description: string;
  candidate: boolean;
  employer: boolean;
  admin: boolean;
}

const initialPermissions: PermissionRule[] = [
  {
    key: "jobs.view",
    module: "Job Search",
    description: "Search and view active job listings & salaries",
    candidate: true,
    employer: true,
    admin: true,
  },
  {
    key: "jobs.apply",
    module: "Job Search",
    description: "Submit 1-click applications & CVs to jobs",
    candidate: true,
    employer: false,
    admin: true,
  },
  {
    key: "jobs.post",
    module: "Employer ATS",
    description: "Create and publish new job postings",
    candidate: false,
    employer: true,
    admin: true,
  },
  {
    key: "applicants.review",
    module: "Employer ATS",
    description: "View candidate CVs, match scores, and move Kanban stages",
    candidate: false,
    employer: true,
    admin: true,
  },
  {
    key: "moderation.audit",
    module: "Administration",
    description: "Approve/reject flagged postings and audit content",
    candidate: false,
    employer: false,
    admin: true,
  },
  {
    key: "users.manage",
    module: "Administration",
    description: "Modify user roles and change system permissions",
    candidate: false,
    employer: false,
    admin: true,
  },
];

export function RBACDashboard() {
  const [permissions, setPermissions] = useState<PermissionRule[]>(initialPermissions);

  const togglePermission = (key: string, role: "candidate" | "employer" | "admin") => {
    setPermissions(prev =>
      prev.map(p => {
        if (p.key !== key) return p;
        const updated = !p[role];
        showSuccess(`Permission '${p.key}' for ${role} set to ${updated ? "ENABLED" : "DISABLED"}`);
        return { ...p, [role]: updated };
      })
    );
  };

  return (
    <Card className="bg-slate-900/60 border-slate-800">
      <CardHeader className="border-b border-slate-800 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-indigo-400" />
              Role-Based Access Control (RBAC) Matrix
            </CardTitle>
            <p className="text-xs text-slate-400 mt-1">
              Configure fine-grained system access levels across user roles.
            </p>
          </div>
          <Badge className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
            3 Core System Roles
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-slate-800 hover:bg-slate-900">
                <TableHead className="text-slate-400">Module & Permission</TableHead>
                <TableHead className="text-slate-400">Description</TableHead>
                <TableHead className="text-slate-400 text-center">Candidate</TableHead>
                <TableHead className="text-slate-400 text-center">Employer</TableHead>
                <TableHead className="text-slate-400 text-center">Admin</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissions.map((rule) => (
                <TableRow key={rule.key} className="border-slate-800/60 hover:bg-slate-900/80">
                  <TableCell className="font-semibold text-white">
                    <div>
                      <span>{rule.module}</span>
                      <span className="block text-xs font-mono text-slate-500">{rule.key}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-slate-300 max-w-xs">
                    {rule.description}
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={rule.candidate}
                      onCheckedChange={() => togglePermission(rule.key, "candidate")}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={rule.employer}
                      onCheckedChange={() => togglePermission(rule.key, "employer")}
                    />
                  </TableCell>
                  <TableCell className="text-center">
                    <Switch
                      checked={rule.admin}
                      onCheckedChange={() => togglePermission(rule.key, "admin")}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

export default RBACDashboard;