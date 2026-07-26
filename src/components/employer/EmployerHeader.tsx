"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function EmployerHeader() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const isEmployer = user.role === "employer";
  const isAdmin = user.role === "admin";

  return (
    <nav className="bg-slate-800/50 py-4 border-b border-slate-800">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/employer/dashboard" className="text-white hover:text-blue-400 transition-colors">
            Dashboard
          </Link>
          <Link to="/employer/jobs" className="text-white hover:text-blue-400 transition-colors">
            Jobs
          </Link>
          {isEmployer && (
            <Link to="/employer/profile" className="text-white hover:text-blue-400 transition-colors">
              Profile
            </Link>
          )}
          {isAdmin && (
            <Link to="/admin" className="text-white hover:text-blue-400 transition-colors">
              Admin
            </Link>
          )}
        </div>
        <div className="text-sm text-slate-300">
          {user.email}
        </div>
      </div>
    </nav>
  );
}