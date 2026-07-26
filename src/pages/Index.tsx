"import React from "react";
import { AuthProvider } from "@/hooks/useAuth";
import { JobSearchPage } from "@/components/candidate/JobSearchPage";
import { Header } from "@/components/ui/Header";
import { ToastNotifier } from "@/components/ui/ToastNotifier";

const Index = () => {
  return (
    <AuthProvider>
      <Header />
      <ToastNotifier />
      <JobSearchPage />
    </AuthProvider>
  );
};

export default Index;