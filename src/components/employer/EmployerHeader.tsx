"use client";

import React from "react";
import { Header } from "@/components/ui/Header";
import { Nav, NavItem, Separator } from "@/components/ui/nav";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";

export function EmployerHeader() {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    return null;
  }

  const isEmployer = user.role === "employer";
  const isAdmin = user.role === "admin";

  return (
    <nav className="bg-slate-800/50 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Nav>
            <NavItem href="/employer/dashboard">
              <Icon as={Icon} className="h-6 w-6 text-white" fill="currentColor" name="home" />
              <span className="hidden md:inline-block text-sm font-medium text-white">Dashboard</span>
            </NavItem>
            <NavItem href="/employer/jobs">
              <Icon as={Icon} className="h-6 w-6 text-white" fill="currentColor" name="briefcase" />
              <span className="hidden md:inline-block text-sm font-medium text-white">Jobs</span>
            </NavItem>
            {isEmployer && (
              <NavItem href="/employer/profile">
                <Icon as={Icon} className="h-6 w-6 text-white" fill="currentColor" name="user" />
                <span className="hidden md:inline-block text-sm font-medium text-white">Profile</span>
              </NavItem>
            )}
            {isAdmin && (
              <NavItem href="/admin">
                <Icon as={Icon} className="h-6 w-6 text-white" fill="currentColor" name="shield" />
                <span className="hidden md:inline-block text-sm font-medium text-white">Admin</span>
              </NavItem>
            )}
          </Nav>
          <Separator className="my-4" />
          <div className="text-sm text-slate-300">
            {user.full_name}
          </label>
        </div>
      </div>
    </div>
  );
}