"use client";

import React from "react";
import { EmployerJobForm } from "@/components/employer/JobForm";

export default function EmployerJobCreate() {
  const handleSubmit = (jobData: any) => {
    // Handle job creation logic here
    // For now, just navigate back to jobs list
    window.history.back();
  };

  return (
    <EmployerJobForm 
      mode="create" 
      onSubmit={handleSubmit} 
    />
  );
}