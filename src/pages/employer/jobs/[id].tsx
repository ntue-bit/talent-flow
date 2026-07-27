"use client";

import React from "react";
import { EmployerJobForm } from "@/components/employer/JobForm";
import { useParams } from "react-router-dom";

export default function EmployerJobEdit() {
  const params = useParams();
  const jobId = params.id as string;

  const handleSubmit = (_jobData: any) => {
    window.history.back();
  };

  return (
    <EmployerJobForm mode="edit" jobId={jobId} onSubmit={handleSubmit} />
  );
}