"use client";

import React from "react";
import { EmployerJobForm } from "@/components/employer/JobForm";
import { useParams } from "react-router-dom";

export default function EmployerJobEdit() {
  const params = useParams();
  const jobId = params.id as string;

  const handleSubmit = (jobData: any) => {
    // Handle job update logic here
    // For now, just navigate back to jobs list
    window.history.back();
  };

  return (
    <EmployerJobForm mode="edit" jobId={jobId} onSubmit={handleSubmit} />
  );
}