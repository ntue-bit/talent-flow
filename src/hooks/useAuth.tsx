"use client";

import { useEffect, useState, useContext, createContext, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signOut: async () => {},
  refreshUser: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const syncUserProfile = async (sessionUser: any) => {
    try {
      // 1. Try to fetch profile from public.users table
      const { data: profile, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", sessionUser.id)
        .maybeSingle();

      if (profile) {
        setUser(profile as User);
        return;
      }

      // 2. If profile not found in public.users, construct user object from metadata
      const fallbackUser: User = {
        id: sessionUser.id,
        email: sessionUser.email || "",
        full_name: sessionUser.user_metadata?.full_name || sessionUser.email?.split("@")[0] || "User",
        role: sessionUser.user_metadata?.role || "candidate",
        avatar_url: sessionUser.user_metadata?.avatar_url || "",
        created_at: sessionUser.created_at || new Date().toISOString(),
      };

      setUser(fallbackUser);

      // 3. Attempt to insert/upsert into public.users table in background
      await supabase.from("users").upsert({
        id: sessionUser.id,
        email: sessionUser.email,
        full_name: fallbackUser.full_name,
        role: fallbackUser.role,
      });
    } catch (err) {
      console.warn("User sync notice:", err);
      if (sessionUser) {
        setUser({
          id: sessionUser.id,
          email: sessionUser.email || "",
          full_name: sessionUser.user_metadata?.full_name || sessionUser.email?.split("@")[0],
          role: sessionUser.user_metadata?.role || "candidate",
        });
      }
    }
  };

  const refreshUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.user) {
      await syncUserProfile(session.user);
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    // Initial Session Check
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        syncUserProfile(session.user).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    });

    // Listen for Auth State Changes
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await syncUserProfile(session.user);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };