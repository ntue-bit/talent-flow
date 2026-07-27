"use client";

import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldAlert, CheckCircle2, XCircle, Eye, AlertTriangle, Building2, MapPin, DollarSign } from "lucide-react";
import { showSuccess, showError } from "@/utils/toast";

interface FlaggedPosting {
  id: string;
  title: string;
  company_name: string;
  location: string;
  salary_range: string;
  flag_reason: string;
  risk_level: "High" | "Medium" | "Low";
  created_at: string;
}

const mockFlaggedJobs: FlaggedPosting[] = [
  {
    id: "job-mod-1",
    title: "Crypto Trader & Account Manager (Work From Home)",
    company_name: "Apex Wealth Global",
    location: "Remote",
    salary_range: "$10,000 / week",
    flag_reason: "Unrealistic compensation pattern & missing corporate registration",
    risk_level: "High",
    created_at: "1 hour ago",
  },
  {
    id: "job-mod-2",
    title: "Lead AI Engineer",
    company_name: "Veritas AI Labs",
    location: "San Francisco, CA",
    salary_range: "$180,000 - $220,000",
    flag_reason: "Automated keyword audit flagged suspicious contact links in description",
    risk_level: "Medium",
    created_at: "4 hours ago",
  },
];

export function ModerationQueue() {
  const [queue, setQueue] = useState<FlaggedPosting[]>(mockFlaggedJobs);

  const handleApprove = (id: string, title: string) => {
    setQueue(prev => prev.filter(item => item.id !== id));
    showSuccess(`Job posting '${title}' approved & published`);
  };

  const handleReject = (id: string, title: string) => {
    setQueue(prev => prev.filter(item => item.id !== id));
    showError(`Job posting '${title}' rejected & removed`);
  };

  return (
    <Card className="bg-slate-900/60 border-slate-800">
      <CardHeader className="border-b border-slate-800 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              Content Moderation Queue
            </CardTitle>
            <p className="text-xs text-slate-400 mt-1">
              Review flagged listings, spam reports, and policy compliance issues.
            </p>
          </div>
          <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/20">
            {queue.length} Pending Audit
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {queue.length === 0 ? (
          <div className="py-12 text-center text-slate-400 space-y-2">
            <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
            <p className="font-medium text-white">Moderation Queue Clear</p>
            <p className="text-xs text-slate-500">All pending job listings have been reviewed and audited.</p>
          </div>
        ) : (
          queue.map((item) => (
            <div
              key={item.id}
              className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3 hover:border-slate-700 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-900 pb-3">
                <div>
                  <h4 className="font-bold text-white text-base">{item.title}</h4>
                  <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                    <Building2 className="h-3.5 w-3.5 text-slate-500" /> {item.company_name}
                    <span>•</span>
                    <MapPin className="h-3.5 w-3.5 text-slate-500" /> {item.location}
                    <span>•</span>
                    <DollarSign className="h-3.5 w-3.5 text-slate-500" /> {item.salary_range}
                  </p>
                </div>

                <Badge
                  className={
                    item.risk_level === "High"
                      ? "bg-red-500/10 text-red-400 border-red-500/20"
                      : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  }
                >
                  <AlertTriangle className="h-3 w-3 mr-1" />
                  Risk: {item.risk_level}
                </Badge>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 text-xs">
                <span className="font-semibold text-amber-400">Flag Reason: </span>
                <span className="text-slate-300">{item.flag_reason}</span>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-slate-500">Submitted {item.created_at}</span>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleReject(item.id, item.title)}
                    className="border-red-500/30 text-red-400 hover:bg-red-500/10 text-xs"
                  >
                    <XCircle className="h-3.5 w-3.5 mr-1" /> Reject & Ban
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleApprove(item.id, item.title)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 mr-1" /> Approve Posting
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
}

export default ModerationQueue;