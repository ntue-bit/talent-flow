"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-white">
          TalentFlow
        </Link>
        <nav className="hidden md:flex items-center space-x-4">
          <Link to="/" className="text-slate-300 hover:text-white transition-colors">
            Home
          </Link>
          <Link to="/jobs" className="text-slate-300 hover:text-white transition-colors">
            Jobs
          </Link>
          <Link to="/dashboard" className="text-slate-300 hover:text-white transition-colors">
            Dashboard
          </Link>
          <Link to="/profile" className="text-slate-300 hover:text-white transition-colors">
            Profile
          </Link>
        </nav>
        <div className="flex items-center space-x-2">
          <Button variant="default" size="sm" asChild>
            <Link to="/login">Sign In</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}