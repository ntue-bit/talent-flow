"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Application } from "@/types";

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      // Redirect to login if not authenticated
      navigate("/login");
      return;
    }

    const fetchApplications = async () => {
      try {
        const { data, error } = await supabase
          .from("applications")
          .select("*, job:jobs(*)")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (error) throw error;
        setApplications((data as Application[]) || []);
      } catch (error) {
        console.error("Error fetching applications:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto p-6 text-center">
        Please sign in to view your dashboard
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold">My Applications</h1>

      {applications.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No applications found. Start by applying to jobs!
          </p>
          <Button
            variant="default"
            className="mt-4"
            onClick={() => navigate("/")}
          >
            Browse Jobs
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <Card key={application.id}>
              <CardHeader>
                <CardTitle>
                  {application.job?.title || "Unknown Job"}
                </CardTitle>
                <Badge
                  variant={
                    application.status === "Applied"
                      ? "outline"
                      : application.status === "Interview"
                      ? "default"
                      : "secondary"
                  }
                >
                  {application.status}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Applied:{" "}
                  {new Date(application.created_at).toLocaleDateString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  Location: {application.job?.location || "Unknown"}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;