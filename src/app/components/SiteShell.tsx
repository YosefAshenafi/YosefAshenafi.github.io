"use client";

import { ReactNode, useEffect } from "react";
import { Toaster } from "react-hot-toast";
import { useReveal } from "@/hooks/useReveal";

export default function SiteShell({ children }: { children: ReactNode }) {
  useReveal();

  // Keep a copy of the site on this device so it opens without a network (see public/sw.js).
  // When a new sw.js replaces an old one, the page on screen may be an old saved copy,
  // so reload once to show the current version.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    if (location.protocol !== "https:") return;
    const sw = navigator.serviceWorker;
    if (sw.controller) {
      let reloaded = false;
      sw.addEventListener("controllerchange", () => {
        if (reloaded) return;
        reloaded = true;
        location.reload();
      });
    }
    sw.register("/sw.js").catch(() => {});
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
