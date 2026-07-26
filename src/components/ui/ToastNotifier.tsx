"use client";

import { Toaster } from "sonner";

export function ToastNotifier() {
  return (
    <Toaster
      position="bottom-right"
      richColors
      closeButton
      expandAsSingle
      visibleToasts={5}
    />
  );
}