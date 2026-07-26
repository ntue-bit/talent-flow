"use client";

import React from "react";
import { AuthProvider } from "@/hooks/useAuth";
import { Header } from "@/components/ui/Header";
import { JobSearchPage } from "@/components/candidate/JobSearchPage";
import { ToastNotifier } from "@/components/ui/ToastNotifier";
import { EmployerHeaderWrapper } from "@/components/employer/EmployerHeaderWrapper";

function Index() {
  return (
    <AuthProvider>
      <EmployerHeaderWrapper />
      <Header />
      <ToastNotifier />
      <JobSearchPage />
    </AuthProvider>
  );
}

export default Index;