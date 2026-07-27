import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Briefcase, User, LogOut, Shield } from "lucide-react";

export function Header() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white">
          <Briefcase className="h-6 w-6 text-blue-500" />
          <span>JobPortal</span>
        </Link>

        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/dashboard")}
                className="text-slate-300 hover:text-white"
              >
                Dashboard
              </Button>
              
              {user.role === "employer" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/employer/dashboard")}
                  className="text-slate-300 hover:text-white"
                >
                  Employer Portal
                </Button>
              )}

              {user.role === "admin" && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/admin")}
                  className="text-amber-400 hover:text-amber-300"
                >
                  <Shield className="h-4 w-4 mr-1" />
                  Admin
                </Button>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/profile")}
                className="text-slate-300 hover:text-white"
              >
                <User className="h-4 w-4 mr-1" />
                Profile
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={signOut}
                className="text-slate-300 hover:text-white border-slate-700"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate("/login")}
                className="text-slate-300 hover:text-white"
              >
                Sign In
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => navigate("/login")}
              >
                Get Started
              </Button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;