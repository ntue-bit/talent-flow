import React from "react";
import { Toaster } from "sonner";

export function ToastNotifier() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "#0f172a",
          color: "#fff",
          border: "1px solid #1e293b",
        },
      }}
    />
  );
}

export default ToastNotifier;