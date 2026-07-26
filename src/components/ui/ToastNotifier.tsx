"use client";

import { Toaster } from "sonner";
import { useEffect } from "react";

export default function ToastNotifier() {
  useEffect(() => {
    // This component just renders the Toaster
  }, []);

  return (
    <Toaster
      position="top-center"
      timeout={3000}
      hideProgressBar={false}
      closeOnClick
      pauseOnHover
      theme="light"
    />
  );
}

export default ToastNotifier;