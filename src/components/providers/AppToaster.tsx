"use client";

import { Toaster } from "sonner";
import { useTheme } from "@/components/providers/ThemeProvider";

export function AppToaster() {
  const { theme } = useTheme();
  return (
    <Toaster
      position="top-center"
      theme={theme}
      richColors
      closeButton
      toastOptions={{
        style: {
          fontFamily: "var(--font-sans), Tahoma, sans-serif",
          direction: "rtl",
          borderRadius: "18px",
          border: "1px solid var(--line)",
          background: "var(--surface)",
          color: "var(--ink)",
        },
      }}
    />
  );
}
