"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Briefcase, Github, Twitter, Linkedin, Mail, Sparkles, ShieldCheck, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-sm mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400 font-extrabold tracking-tight">
                TalentPulse<span className="text-blue-500">.ai</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              The AI-powered recruitment engine matching top engineering, product, and executive talent with industry-leading global companies.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-wider">For Candidates</h4>
            <ul className="space-y-2.5">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Explore Jobs</Link></li>
              <li><Link to="/dashboard" className="hover:text-blue-400 transition-colors">Application Tracker</Link></li>
              <li><Link to="/profile" className="hover:text-blue-400 transition-colors">AI Resume Builder</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Salary Calculator</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Career Advice</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-wider">For Employers</h4>
            <ul className="space-y-2.5">
              <li><Link to="/employer/jobs/new" className="hover:text-blue-400 transition-colors">Post a Job</Link></li>
              <li><Link to="/employer/dashboard" className="hover:text-blue-400 transition-colors">ATS Candidate Board</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Talent Matching API</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Enterprise Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-xs uppercase tracking-wider">Platform Security</h4>
            <div className="bg-slate-900/80 rounded-xl p-4 border border-slate-800/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
                <ShieldCheck className="h-4 w-4" /> SOC2 Type II Certified
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-blue-400">
                <Sparkles className="h-4 w-4" /> AI Bias Filtered
              </div>
              <p className="text-xs text-slate-500">
                Data protected with end-to-end enterprise encryption and automated GDPR compliance.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} TalentPulse AI Technologies Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Service</a>
            <a href="#" className="hover:text-slate-400">Security</a>
            <a href="#" className="hover:text-slate-400">Cookies Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;