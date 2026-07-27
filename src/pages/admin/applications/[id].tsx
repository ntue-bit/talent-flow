"use client";

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Save } from "lucide-react";
import type { Application } from "@/types";

export default function AdminApplicationEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [applicationData, setApplicationData] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.role !== "admin") {
      navigate("/unauthorized");
      return;
    }

    const fetchApplication = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from("applications")
          .select("*, job:jobs(*), candidate:profiles(*)")
          .eq("id", id)
          .single();

        if (error) throw error;
        setApplicationData(data as Application);
      } catch (error) {
        console.error("Error fetching application:", error);
        toast({
          title: "Error loading application",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [id, user, navigate]);

  const handleStatusChange = async (newStatus: string) => {
    if (!applicationData) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("applications")
        .update({ status: newStatus })
        .eq("id", applicationData.id);

      if (error) throw error;
      
      setApplicationData((prev: Application | null) => prev ? { ...prev, status: newStatus } : null);
      toast({
        title: "Application updated",
        description: `Status changed to ${newStatus}`,
      });
    } catch (error) {
      toast({
        title: "Failed to update application",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (!applicationData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Application Not Found</h2>
          <Button onClick={() => navigate("/admin")} className="mt-4">
            Back to Admin
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate("/admin")}
        className="flex items-center gap-2 mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Admin
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Application Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Candidate</label>
              <p className="font-medium">{applicationData.candidate_name || applicationData.candidate?.full_name || "Unknown"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <p>{applicationData.candidate?.email || "N/A"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Job</label>
              <p>{applicationData.job?.title || "Unknown Job"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Applied</label>
              <p>{new Date(applicationData.created_at).toLocaleDateString()}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Status</label>
              <Select
                value={applicationData.status}
                onValueChange={handleStatusChange}
                disabled={isSaving}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Applied">Applied</SelectItem>
                  <SelectItem value="Interview">Interview</SelectItem>
                  <SelectItem value="Offer">Offer</SelectItem>
                  <SelectItem value="Hired">Hired</SelectItem>
                  <SelectItem value="Rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Status Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleStatusChange("Interview")}
                disabled={isSaving}
              >
                Schedule Interview
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleStatusChange("Offer")}
                disabled={isSaving}
              >
                Send Offer
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleStatusChange("Rejected")}
                disabled={isSaving}
              >
                Reject Application
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}