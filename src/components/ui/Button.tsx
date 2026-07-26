"use client";

import React from "react";
import clsx from "clsx";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "default" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

export function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  disabled = false 
}: ButtonProps) {
  const baseClasses = "font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300",
    default: "bg-slate-100 text-slate-800 hover:bg-slate-200",
    danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90"
  };

  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3"
  };

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        baseClasses,
        variants[variant],
        sizeClasses[size]
      )}
    >
      {children}
    </button>
  );
}

export default Button;