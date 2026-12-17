"use client";

import { MotionConfig } from "framer-motion";
import { Toaster } from "sonner";
import { ThemeProvider } from "./theme-provider";

/**
 * Single composition point for app-wide providers:
 * - next-themes (light default, persistent dark mode)
 * - Framer Motion MotionConfig respecting OS reduced-motion preferences
 * - Sonner toast notifications
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        {children}
        <Toaster richColors position="bottom-right" closeButton />
      </MotionConfig>
    </ThemeProvider>
  );
}
