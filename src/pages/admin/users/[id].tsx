"use client";

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "@/components/ui/use-toast";
import { ArrowLeft, Save, User, Mail, Shield } from "lucide-react";

export default function AdminUserEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (user?.role !== "admin") {
      navigate("/unauthorized");
      return;
    }

    const fetchUser = async () => {
      if (!id) return;
      
      try {
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", id)
          .single();

        if (error) throw error;
        setUserData(data);
      } catch (error) {
        console.error("Error fetching user:", error);
        toast({
          title: "Error loading user",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, user, navigate]);

  const handleRoleChange = async (newRole: string) => {
    if (!userData) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("users")
        .update({ role: newRole })
        .eq("id", userData.id);

      if (error) throw error;
      
      setUserData((prev: any) => prev ? { ...prev, role: newRole } : null);
      toast({
        title: "User updated",
        description: `Role changed to ${newRole}`,
      });
    } catch (error) {
      toast({
        title: "Failed to update user",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleNameChange = async (newName: string) => {
    if (!userData) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("users")
        .update({ full_name: newName })
        .eq("id", userData.id);

      if (error) throw error;
      
      setUserData((prev: any) => prev ? { ...prev, full_name: newName } : null);
      toast({
        title: "User updated",
        description: "Name changed successfully",
      });
    } catch (error) {
      toast({
        title: "Failed to update user",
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

  if (!userData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">User Not Found</h2>
          <Button onClick={() => navigate("/admin/users")} className="mt-4">
            Back to Users
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate("/admin/users")}
        className="flex items-center gap-2 mb-4"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Users
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Edit User: {userData.full_name || userData.email}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Full Name</label>
              <Input
                value={userData.full_name || ""}
                onChange={(e) => handleNameChange(e.target.value)}
                disabled={isSaving}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <Input
                value={userData.email}
                disabled
                className="bg-muted"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Role</label>
            <div className="flex items-center gap-4 mt-2">
              <Select
                value={userData.role}
                onValueChange={handleRoleChange}
                disabled={isSaving}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="candidate">Candidate</SelectItem>
                  <SelectItem value="employer">Employer</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
              <Badge variant={userData.role === "admin" ? "destructive" : userData.role === "employer" ? "default" : "outline"}>
                <Shield className="h-3 w-3 mr-1" />
                Current: {userData.role}
              </Badge>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            <p>User ID: {userData.id}</p>
            <p>Joined: {new Date(userData.created_at).toLocaleDateString()}</p>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              variant="default"
              onClick={() => navigate("/admin/users")}
              disabled={isSaving}
            >
              <Save className="h-4 w-4 mr-2" />
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}