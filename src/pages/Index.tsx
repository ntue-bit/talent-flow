import React from "react";
import { AuthProvider } from "@/hooks/useAuth";
import { JobSearchPage } from "@/components/candidate/JobSearchPage";
import { Header } from "@/components/ui/Header";

function Index() {
  return (
    <AuthProvider>
      <Header />
      <JobSearchPage />
    </AuthProvider>
  );
}

export default Index;