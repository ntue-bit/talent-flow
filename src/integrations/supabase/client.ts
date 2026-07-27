import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://rdfoloudmormgbdihnkd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJkZm9sb3VkbW9ybWdiZGlobmtkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ4MjU0ODAsImV4cCI6MjEwMDQwMTQ4MH0.xI7X0kvHr3BJ79_m34MsKmldpiuJZLhPfptw18WR8G8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});