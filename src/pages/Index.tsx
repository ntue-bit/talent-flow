import React from "react";
import { AuthProvider } from "@/hooks/useAuth";
import { JobSearchPage } from "@/components/candidate/JobSearchPage";
import ToastNotifier from "@/components/ui/ToastNotifier";

const Index = () => {
  return (
    <AuthProvider>
      <ToastNotifier />
      <JobSearchPage />
    </AuthProvider>
  );
};

export default Index;