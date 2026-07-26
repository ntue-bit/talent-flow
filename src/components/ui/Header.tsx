"use client";

import React from "react";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-semibold text-primary">
              TalentFlow
            </Link>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-gray-700 hover:text-primary">
              Home
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-primary">
              Dashboard
            </Link>
            <Link to="/login" className="text-gray-700 hover:text-primary">
              Login
            </Link>
          </nav>
          <div className="flex items-center">
            {user ? (
              <div className="ml-4">
                <Button variant="secondary" size="sm">
                  Profile
                </Button>
                <Button variant="default" size="sm" onClick={() => window.location.href = "/logout"}>
                  Logout
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button variant="default" size="sm">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;