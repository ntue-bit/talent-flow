"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./Button";

export function Header() {
  return (
    <nav className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-white font-semibold text-xl">
            MyApp
          </Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/profile" className="text-white hover:text-blue-400">
            Profile
          </Link>
          <Link to="/dashboard" className="text-white hover:text-blue-400">
            Dashboard
          </Link>
          <Link to="/login" className="text-white hover:text-blue-400">
            Sign In
          </Link>
        </div>
      </div>
    </nav>
  );
}