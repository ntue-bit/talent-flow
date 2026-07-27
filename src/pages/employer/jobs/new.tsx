"use client";

import React from "react";
import { EmployerJobForm } from "@/components/employer/JobForm";

export default function EmployerJobCreate() {
  const handleSubmit = (_jobData: any) => {
    window.history.back();
  };

  return (
    <EmployerJobForm mode="create" onSubmit={handleSubmit} />
  );
}