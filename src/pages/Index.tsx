"use client";

import React from "react";
import { AuthProvider } from "@/hooks/useAuth";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { JobSearchPage } from "@/components/candidate/JobSearchPage";
import { ToastNotifier } from "@/components/ui/ToastNotifier";

export function Index() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        <Header />
        <ToastNotifier />
        
        <main className="container mx-auto px-4 py-8 flex-1">
          <JobSearchPage />
        </main>

        <Footer />
      </div>
    </AuthProvider>
  );
}

export default Index;