"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import type { Application } from "@/types";

export default function EmployerApplicationView() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      if (!user) {
        navigate("/unauthorized");
        return;
      }
      // In a real app, you'd get the application ID from the URL params.
      // For now, we just simulate loading.
      setLoading(false);
    };

    fetchApplication();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Application Details</h1>
      {application ? (
        <Card>
          <CardHeader>
            <CardTitle>
              {application.candidate_name} - {application.job_title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                <strong>Status:</strong> {application.status}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Applied At:</strong>{" "}
                {new Date(application.applied_at).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Candidate:</strong> {application.candidate_name} (
                {application.candidate_email})
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              variant="secondary"
              size="sm"
              className="mr-2"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading application details...</p>
        </div>
      )}
    </div>
  );
}</arg_value>I see the file wasn't properly closed. Let me write it completely:

<dyad-write path="src/pages/EmployerApplicationView.tsx" description="Fixed syntax error and replaced next/navigation with react-router-dom">
"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import type { Application } from "@/types";

export default function EmployerApplicationView() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      if (!user) {
        navigate("/unauthorized");
        return;
      }
      // In a real app, you'd get the application ID from the URL params.
      // For now, we just simulate loading.
      setLoading(false);
    };

    fetchApplication();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Application Details</h1>
      {application ? (
        <Card>
          <CardHeader>
            <CardTitle>
              {application.candidate_name} - {application.job_title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                <strong>Status:</strong> {application.status}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Applied At:</strong>{" "}
                {new Date(application.applied_at).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Candidate:</strong> {application.candidate_name} (
                {application.candidate_email})
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              variant="secondary"
              size="sm"
              className="mr-2"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading application details...</p>
        </div>
      )}
    </div>
  );
}