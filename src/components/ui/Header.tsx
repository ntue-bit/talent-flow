"use client";

import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  User, 
  LogOut, 
  Shield, 
  Bell, 
  Sparkles, 
  Layers, 
  Building2, 
  ChevronDown,
  Bookmark,
  CheckCircle2,
  FileText
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: "Application Viewed", desc: "Senior Full Stack Role at Stripe", time: "10m ago", read: false },
    { id: 2, title: "New Job Match (96%)", desc: "Staff Engineer at Vercel", time: "1h ago", read: false },
    { id: 3, title: "Interview Request", desc: "Lead Architect at Linear", time: "1d ago", read: true },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-200">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg text-white tracking-tight flex items-center gap-1">
              TalentPulse<span className="text-blue-500">.ai</span>
            </span>
            <span className="text-[10px] text-slate-400 tracking-wider uppercase font-medium">Enterprise Recruiting</span>
          </div>
        </Link>

        {/* Primary Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1 rounded-full border border-slate-800/60 text-sm">
          <Link
            to="/"
            className={`px-4 py-1.5 rounded-full font-medium transition-all ${
              isActive("/") 
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" 
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            Explore Jobs
          </Link>
          <Link
            to="/dashboard"
            className={`px-4 py-1.5 rounded-full font-medium transition-all ${
              isActive("/dashboard") 
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30" 
                : "text-slate-300 hover:text-white hover:bg-slate-800/60"
            }`}
          >
            My Applications
          </Link>
          {(user?.role === "employer" || user?.role === "admin" || !user) && (
            <Link
              to="/employer/dashboard"
              className={`px-4 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 ${
                isActive("/employer/dashboard") 
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30" 
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <Building2 className="h-3.5 w-3.5 text-indigo-400" />
              Employer Portal
            </Link>
          )}
          {user?.role === "admin" && (
            <Link
              to="/admin"
              className={`px-4 py-1.5 rounded-full font-medium transition-all flex items-center gap-1.5 ${
                isActive("/admin") 
                  ? "bg-amber-600 text-white shadow-md shadow-amber-600/30" 
                  : "text-amber-400 hover:text-amber-300 hover:bg-amber-950/30"
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              Admin Suite
            </Link>
          )}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          {/* Post Job Quick CTA */}
          <Button
            size="sm"
            onClick={() => navigate("/employer/jobs/new")}
            className="hidden lg:flex bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium shadow-md shadow-blue-600/20 border-0"
          >
            <Sparkles className="h-3.5 w-3.5 mr-1.5 text-blue-200" />
            Post a Job
          </Button>

          {user ? (
            <div className="flex items-center gap-2">
              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-slate-700 transition-all relative"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 text-xs z-50">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                      <span className="font-semibold text-white text-sm">Notifications</span>
                      <Badge variant="outline" className="text-[10px] bg-blue-500/10 text-blue-400 border-blue-500/20">3 Unread</Badge>
                    </div>
                    <div className="space-y-2.5">
                      {notifications.map((n) => (
                        <div key={n.id} className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60 hover:border-slate-700 transition-colors">
                          <div className="flex justify-between items-start">
                            <span className="font-medium text-slate-200">{n.title}</span>
                            <span className="text-[10px] text-slate-500">{n.time}</span>
                          </div>
                          <p className="text-slate-400 mt-0.5">{n.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* User Dropdown Button */}
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-full pl-2 pr-3 py-1">
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                  {user.full_name?.charAt(0) || user.email?.charAt(0).toUpperCase()}
                </div>
                <div className="hidden xl:flex flex-col text-left">
                  <span className="text-xs font-medium text-slate-200 leading-tight">
                    {user.full_name || user.email?.split("@")[0]}
                  </span>
                  <span className="text-[10px] text-slate-400 capitalize">
                    {user.role || "Candidate"}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => navigate("/profile")}
                  className="h-6 w-6 text-slate-400 hover:text-white"
                  title="Profile"
                >
                  <User className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={signOut}
                  className="h-6 w-6 text-slate-400 hover:text-red-400"
                  title="Sign Out"
                >
                  <LogOut className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/login")}
                className="text-slate-300 hover:text-white"
              >
                Sign In
              </Button>
              <Button
                size="sm"
                onClick={() => navigate("/login")}
                className="bg-blue-600 hover:bg-blue-500 text-white font-medium"
              >
                Get Started
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;