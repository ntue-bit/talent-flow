"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, Briefcase, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm mt-auto py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white">
              <Briefcase className="h-4 w-4" />
            </div>
            <span>Olcommz Talent Flow</span>
          </div>
          <p className="text-slate-400 text-xs max-w-md leading-relaxed">
            The Olcommz-powered recruitment engine matching top engineering, product, and executive talent with industry-leading global companies.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Candidates</h4>
          <ul className="space-y-1.5 text-xs">
            <li><Link to="/" className="hover:text-white transition-colors">Browse Job Postings</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition-colors">Application Tracker</Link></li>
            <li><Link to="/profile" className="hover:text-white transition-colors">Candidate Profile & CV</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Employers</h4>
          <ul className="space-y-1.5 text-xs">
            <li><Link to="/employer/dashboard" className="hover:text-white transition-colors">Recruiter Dashboard</Link></li>
            <li><Link to="/employer/jobs/new" className="hover:text-white transition-colors">Post a Position</Link></li>
            <li><Link to="/employer/jobs" className="hover:text-white transition-colors">Manage Postings</Link></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
        <p>© {new Date().getFullYear()} Olcommz Talent Flow. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-emerald-400">
            <ShieldCheck className="h-3.5 w-3.5" /> Verified Security
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;