"use client";

import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { showSuccess, showError } from "@/utils/toast";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { 
  User, 
  Building2, 
  Mail, 
  Lock, 
  Sparkles,
  AlertCircle
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, refreshUser } = useAuth();

  const initialTab = searchParams.get("tab") === "signup" ? "signup" : "signin";
  const [activeTab, setActiveTab] = useState<"signin" | "signup">(initialTab as "signin" | "signup");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sign In Form State
  const [signInEmail, setSignInEmail] = useState("");
  const [signInPassword, setSignInPassword] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Sign Up Form State
  const [signUpFullName, setSignUpFullName] = useState("");
  const [signUpEmail, setSignUpEmail] = useState("");
  const [signUpPassword, setSignUpPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<"candidate" | "employer">("candidate");
  const [isSigningUp, setIsSigningUp] = useState(false);

  useEffect(() => {
    if (user) {
      if (user.role === "employer") {
        navigate("/employer/dashboard");
      } else if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }
  }, [user, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!signInEmail || !signInPassword) {
      const msg = "Please enter both email and password";
      setErrorMessage(msg);
      showError(msg);
      return;
    }

    setIsSigningIn(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: signInEmail.trim(),
        password: signInPassword,
      });

      if (error) throw error;

      showSuccess("Signed in successfully!");
      await refreshUser();
      
      // Determine redirection based on user metadata/role
      const userRole = data.session?.user?.user_metadata?.role;
      if (userRole === "employer") {
        navigate("/employer/dashboard");
      } else if (userRole === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error: any) {
      console.error("Sign in error:", error);
      const msg = error.message || "Invalid login credentials";
      setErrorMessage(msg);
      showError(msg);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!signUpEmail || !signUpPassword || !signUpFullName) {
      const msg = "Please fill in all required fields";
      setErrorMessage(msg);
      showError(msg);
      return;
    }

    if (signUpPassword.length < 6) {
      const msg = "Password must be at least 6 characters long";
      setErrorMessage(msg);
      showError(msg);
      return;
    }

    setIsSigningUp(true);
    try {
      // 1. Trigger Supabase SignUp
      const { data, error } = await supabase.auth.signUp({
        email: signUpEmail.trim(),
        password: signUpPassword,
        options: {
          data: {
            full_name: signUpFullName.trim(),
            role: selectedRole,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        // 2. Insert record into public.users table
        await supabase.from("users").upsert({
          id: data.user.id,
          email: signUpEmail.trim(),
          full_name: signUpFullName.trim(),
          role: selectedRole,
        });

        if (selectedRole === "candidate") {
          await supabase.from("candidate_profiles").upsert({
            id: data.user.id,
            headline: "Software Engineer",
          });
        } else if (selectedRole === "employer") {
          await supabase.from("employers").upsert({
            id: data.user.id,
            company_name: `${signUpFullName.trim()}'s Company`,
          });
        }

        showSuccess("Account created successfully!");
        
        if (data.session) {
          await refreshUser();
          navigate(selectedRole === "employer" ? "/employer/dashboard" : "/dashboard");
        } else {
          showSuccess("Account registered! Please sign in with your credentials.");
          setActiveTab("signin");
          setSignInEmail(signUpEmail);
        }
      }
    } catch (error: any) {
      console.error("Sign up error:", error);
      const msg = error.message || "Failed to create account";
      setErrorMessage(msg);
      showError(msg);
    } finally {
      setIsSigningUp(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      <Header />

      <main className="container mx-auto px-4 py-12 flex items-center justify-center flex-1">
        <div className="w-full max-w-lg space-y-6">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full text-xs text-blue-400 font-semibold">
              <Sparkles className="h-3.5 w-3.5" /> Direct Account Portal
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              {activeTab === "signin" ? "Welcome Back" : "Create Your Account"}
            </h1>
            <p className="text-sm text-slate-400">
              {activeTab === "signin"
                ? "Access your candidate applications, employer dashboard, or admin tools."
                : "Join thousands of job seekers and hiring managers."}
            </p>
          </div>

          <Card className="bg-slate-900/80 border-slate-800 shadow-2xl p-6">
            <Tabs value={activeTab} onValueChange={(val) => {
              setActiveTab(val as "signin" | "signup");
              setErrorMessage(null);
            }} className="w-full">
              <TabsList className="grid grid-cols-2 bg-slate-950 border border-slate-800 p-1 rounded-xl mb-6">
                <TabsTrigger value="signin" className="rounded-lg text-xs font-semibold data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                  Sign In
                </TabsTrigger>
                <TabsTrigger value="signup" className="rounded-lg text-xs font-semibold data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                  Create Account
                </TabsTrigger>
              </TabsList>

              {/* Error Banner */}
              {errorMessage && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* TAB 1: SIGN IN */}
              <TabsContent value="signin" className="space-y-4">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-300">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        value={signInEmail}
                        onChange={(e) => setSignInEmail(e.target.value)}
                        required
                        className="bg-slate-950 border-slate-800 text-white pl-10 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-300">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={signInPassword}
                        onChange={(e) => setSignInPassword(e.target.value)}
                        required
                        className="bg-slate-950 border-slate-800 text-white pl-10 rounded-xl"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSigningIn}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-blue-600/20"
                  >
                    {isSigningIn ? "Signing in..." : "Sign In to Account"}
                  </Button>
                </form>
              </TabsContent>

              {/* TAB 2: SIGN UP */}
              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-300">Select Account Type</Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedRole("candidate")}
                        className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                          selectedRole === "candidate"
                            ? "bg-blue-600/10 border-blue-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <User className={`h-5 w-5 ${selectedRole === "candidate" ? "text-blue-400" : "text-slate-500"}`} />
                        <div>
                          <p className="font-bold text-xs">Job Seeker</p>
                          <p className="text-[10px] text-slate-400">Apply to tech roles & upload CV</p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedRole("employer")}
                        className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                          selectedRole === "employer"
                            ? "bg-indigo-600/10 border-indigo-500 text-white"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <Building2 className={`h-5 w-5 ${selectedRole === "employer" ? "text-indigo-400" : "text-slate-500"}`} />
                        <div>
                          <p className="font-bold text-xs">Employer</p>
                          <p className="text-[10px] text-slate-400">Post jobs & manage candidates</p>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-300">Full Name</Label>
                    <Input
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      value={signUpFullName}
                      onChange={(e) => setSignUpFullName(e.target.value)}
                      required
                      className="bg-slate-950 border-slate-800 text-white rounded-xl"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-300">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        type="email"
                        placeholder="you@company.com"
                        value={signUpEmail}
                        onChange={(e) => setSignUpEmail(e.target.value)}
                        required
                        className="bg-slate-950 border-slate-800 text-white pl-10 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-slate-300">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        type="password"
                        placeholder="At least 6 characters"
                        value={signUpPassword}
                        onChange={(e) => setSignUpPassword(e.target.value)}
                        required
                        className="bg-slate-950 border-slate-800 text-white pl-10 rounded-xl"
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSigningUp}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl shadow-lg shadow-blue-600/20"
                  >
                    {isSigningUp ? "Creating Account..." : `Register as ${selectedRole === "employer" ? "Employer" : "Candidate"}`}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}