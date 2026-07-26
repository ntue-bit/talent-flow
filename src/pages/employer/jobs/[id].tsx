"use client";

import React from "react";
import { EmployerJobForm } from "@/components/employer/JobForm";
import { useRouter } from "next/navigation";

export default function EmployerJobEdit() {
  const router = useRouter();
  const { id } = router.query;
  
  const handleSubmit = (jobData: any) => {
    // Handle job update logic here
    // For now, just navigate back to jobs list
    window.history.back();
  };

  return (
    <EmployerJobForm 
      mode="edit" 
      jobId={id} 
      onSubmit={handleSubmit} 
    />
  );
}