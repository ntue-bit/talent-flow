"use client";

import React from "react";
import { Toaster } from "sonner";

const ToastNotifier = () => {
  return (
    <Toaster
      position="top-right"
      richColors
      closeButton
      toastOptions={{
        style: {
          borderRadius: "9999px",
          padding: "12px 20px",
          fontSize: "14px",
        },
      }}
    />
  );
};

export default ToastNotifier;