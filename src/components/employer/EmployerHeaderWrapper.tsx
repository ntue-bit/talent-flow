import React from "react";
import { Header } from "@/components/ui/Header";
import { EmployerHeader } from "./EmployerHeader";
import { useAuth } from "@/hooks/use-auth";

export function EmployerHeaderWrapper() {
  const { user } = useAuth();

  return (
    <header className="bg-slate-900/50">
      {user?.role === "employer" || user?.role === "admin" ? (
        <EmployerHeader />
      ) : (
        <Header />
      )}
    </header> {/* Properly closed the <header> tag */}
  );
}