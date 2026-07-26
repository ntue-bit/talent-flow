"use client";

import React from "react";
import { Toaster } from "sonner";

export function ToastNotifier() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        classNames: {
          toast: "bg-slate-900 border-slate-800 text-white",
          description: "text-slate-400",
          actionButton: "bg-blue-600 hover:bg-blue-700",
          cancelButton: "bg-slate-800 hover:bg-slate-700",
        },
      }}
    />
  );
}