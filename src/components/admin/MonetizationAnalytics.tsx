"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, TrendingUp, CreditCard, Sparkles, Building, ArrowUpRight } from "lucide-react";

export function MonetizationAnalytics() {
  const revenueStats = [
    { label: "Total Gross Revenue", value: "$48,250", change: "+18.4%", isPositive: true },
    { label: "Featured Job Upgrades", value: "$16,400", change: "+24.1%", isPositive: true },
    { label: "Employer Monthly Plans", value: "$22,850", change: "+12.0%", isPositive: true },
    { label: "Candidate Placement Fees", value: "$9,000", change: "+8.5%", isPositive: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <DollarSign className="h-6 w-6 text-emerald-400" />
            Monetization & Revenue Analytics
          </h2>
          <p className="text-slate-400 text-sm">
            Track platform billing, featured job listing purchases, and subscription tiers.
          </p>
        </div>
        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
          Q3 Revenue Live
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {revenueStats.map((stat) => (
          <Card key={stat.label} className="bg-slate-900/60 border-slate-800">
            <CardContent className="p-5 space-y-2">
              <span className="text-xs text-slate-400 uppercase font-semibold">{stat.label}</span>
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black text-white">{stat.value}</span>
                <span className="text-xs font-bold text-emerald-400 flex items-center">
                  <ArrowUpRight className="h-3.5 w-3.5" /> {stat.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Package Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-slate-900/60 border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-sm">Featured Job Tier</span>
            <Badge className="bg-blue-500/10 text-blue-400">$299 / post</Badge>
          </div>
          <p className="text-xs text-slate-400">
            Top feed placement, highlighted badge, and 3x candidate visibility for 30 days.
          </p>
          <div className="text-xs text-slate-300 font-semibold pt-1">
            Active Subscriptions: <span className="text-white font-bold">55 Postings</span>
          </div>
        </Card>

        <Card className="bg-slate-900/60 border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-sm">Enterprise Recruiter Pass</span>
            <Badge className="bg-indigo-500/10 text-indigo-400">$899 / mo</Badge>
          </div>
          <p className="text-xs text-slate-400">
            Unlimited ATS candidate exports, priority support, and direct candidate messaging.
          </p>
          <div className="text-xs text-slate-300 font-semibold pt-1">
            Active Companies: <span className="text-white font-bold">24 Employers</span>
          </div>
        </Card>

        <Card className="bg-slate-900/60 border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-sm">AI Match Boost</span>
            <Badge className="bg-emerald-500/10 text-emerald-400">$149 / candidate</Badge>
          </div>
          <p className="text-xs text-slate-400">
            Deep resume parsing and verified technical score reports generated on demand.
          </p>
          <div className="text-xs text-slate-300 font-semibold pt-1">
            Generated Reports: <span className="text-white font-bold">60 Reports</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default MonetizationAnalytics;