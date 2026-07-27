"use client";

import React from "react";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { JobSearchPage } from "@/components/candidate/JobSearchPage";

export function Index() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />
      
      <main className="container mx-auto px-4 py-8 flex-1">
        <JobSearchPage />
      </main>

      <Footer />
    </div>
  );
}

export default Index;