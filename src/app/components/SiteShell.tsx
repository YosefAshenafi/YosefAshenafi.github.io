"use client";

import { ReactNode, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useReveal } from "@/hooks/useReveal";

export default function SiteShell({ children }: { children: ReactNode }) {
  useReveal();

  // Keep a copy of the site on this device so the next visit opens instantly (see public/sw.js).
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    if (location.protocol !== "https:") return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#16181d",
            color: "#EDEFF3",
            borderRadius: "999px",
            fontSize: "14px",
            padding: "12px 16px",
          },
        }}
      />
    </>
  );
}
