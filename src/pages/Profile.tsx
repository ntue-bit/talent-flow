"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { CVUploadModal } from "@/components/candidate/CVUploadModal";
import { supabase } from "@/integrations/supabase/client";
import { showSuccess, showError } from "@/utils/toast";
import { User, Mail, Shield, FileText, Upload, Sparkles, Plus, X, Save, CheckCircle2 } from "lucide-react";

export function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [skills, setSkills] = useState<string[]>(["React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"]);
  const [newSkill, setNewSkill] = useState("");
  const [bio, setBio] = useState("Senior Full Stack Engineer with 6+ years experience crafting scalable web applications.");
  const [targetSalary, setTargetSalary] = useState("150,000");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchProfile = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("users")
          .select("*")
          .eq("id", user.id)
          .single();

        if (error) throw error;
        setProfile(data);
        if (data?.full_name) setFullName(data.full_name);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user, navigate]);

  const handleSaveProfile = async () => {
    if (!user) return;
    try {
      const { error } = await supabase
        .from("users")
        .update({ full_name: fullName })
        .eq("id", user.id);

      if (error) throw error;
      showSuccess("Profile updated successfully!");
    } catch (error) {
      showError("Failed to update profile");
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1 max-w-4xl space-y-8">
        <div className="flex justify-between items-center border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-white">Candidate Profile & CV</h1>
            <p className="text-sm text-slate-400">
              Manage your personal details, AI candidate profile, and verified resume document.
            </p>
          </div>
          <Button onClick={handleSaveProfile} className="bg-blue-600 hover:bg-blue-500 text-white gap-1.5">
            <Save className="h-4 w-4" /> Save Changes
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Avatar & Role Badge Side Card */}
          <Card className="bg-slate-900/60 border-slate-800 p-6 flex flex-col items-center text-center space-y-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-3xl font-black shadow-xl shadow-blue-500/20">
              {fullName?.charAt(0) || user.email?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{fullName || user.email?.split("@")[0]}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{user.email}</p>
              <Badge variant="outline" className="mt-2 bg-blue-500/10 border-blue-500/30 text-blue-400 capitalize">
                {user.role || "Candidate"}
              </Badge>
            </div>

            <div className="w-full pt-4 border-t border-slate-800 space-y-3">
              <Button
                variant="outline"
                className="w-full text-xs border-slate-700 gap-1.5"
                onClick={() => setIsCVModalOpen(true)}
              >
                <Upload className="h-3.5 w-3.5" /> Re-upload Resume
              </Button>
            </div>
          </Card>

          {/* Detailed Editable Information */}
          <div className="md:col-span-2 space-y-6">
            <Card className="bg-slate-900/60 border-slate-800 p-6 space-y-4">
              <CardHeader className="p-0 mb-2">
                <CardTitle className="text-lg font-bold text-white">Personal Information</CardTitle>
              </CardHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold uppercase text-slate-400">Full Name</label>
                  <Input
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="bg-slate-950 border-slate-800 text-white mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase text-slate-400">Professional Bio</label>
                  <Textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="bg-slate-950 border-slate-800 text-white mt-1"
                    rows={3}
                  />
                </div>
              </div>
            </Card>

            {/* Verified Skills & Tags */}
            <Card className="bg-slate-900/60 border-slate-800 p-6 space-y-4">
              <CardHeader className="p-0 mb-2">
                <CardTitle className="text-lg font-bold text-white flex items-center justify-between">
                  <span>Skills & Core Competencies</span>
                  <Badge variant="secondary" className="bg-slate-800 text-xs">
                    {skills.length} Skills
                  </Badge>
                </CardTitle>
              </CardHeader>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    className="bg-slate-950 border border-slate-800 text-slate-200 text-xs py-1 px-3 flex items-center gap-1.5"
                  >
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="hover:text-red-400">
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <Input
                  placeholder="Add a new skill (e.g. Docker, GraphQL)..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSkill()}
                  className="bg-slate-950 border-slate-800 text-white text-xs"
                />
                <Button size="sm" onClick={addSkill} className="bg-slate-800 hover:bg-slate-700 text-white">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <CVUploadModal isOpen={isCVModalOpen} onClose={() => setIsCVModalOpen(false)} />
      <Footer />
    </div>
  );
}

export default ProfilePage;