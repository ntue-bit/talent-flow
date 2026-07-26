"use client";

import React from "react";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableCell, TableBody } from "@/components/ui/table";
import { useEffect, useState } from "react";
import { Job } from "@/types";
import { Application } from "@/types";

export default function EmployerApplicationView() {
  const { user } = useAuth();
  const router = useRouter();
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      if (!user) {
        router.push("/unauthorized");
        return;
      }

      // In a real app, we'd need to get the application ID from URL params
      // For now, we'll fetch a sample application or implement proper routing
      setLoading(false);
    };

    return () => {
      setLoading(false);
    };
  }, [user]);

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
            <CardTitle>{application.candidate_name} - {application.job_title}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                <strong>Status:</strong> {application.status}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Applied At:</strong> {new Date(application.applied_at).toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Candidate:</strong> {application.candidate_name} ({application.candidate_email})
              </p>
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              variant="secondary" 
              size="sm" 
              className="mr-2"
              onClick={() => router.push("/dashboard")}
            >
              Back to Dashboard
            </Button>
          </CardFooter>
        </Card>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Loading application details...</p>
        </div>
      </div>
    </div>
  );
}