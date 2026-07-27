"use client";

import React from "react";
import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-red-600">401</h1>
        <p className="mt-4 text-2xl font-bold">Unauthorized</p>
        <p className="mt-2 text-muted-foreground">
          You don't have permission to access this page.
        </p>
        <Button
          variant="outline"
          size="lg"
          className="mt-6"
          onClick={() => navigate("/")}
        >
          Go Home
        </Button>
      </div>
    </div>
  );
}