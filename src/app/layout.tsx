import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// The site is dark. The page opens straight away; "is-ready" starts the hero's entrance animations.
const themeScript = `(function(){
  try { localStorage.removeItem("theme"); } catch (e) {}
  var root = document.documentElement;
  root.classList.add("dark", "is-ready");
  root.style.colorScheme = "dark";
})();`;

export const metadata: Metadata = {
  title: "Yosef Ashenafi — Senior Software Engineer",
  description:
    "Tech lead and full-stack engineer based in Addis Ababa. Backends, web apps, and mobile — for teams shipping real products.",
  keywords: [
    "Senior Software Engineer",
    "Tech Lead",
    "React",
    "Next.js",
    "Node.js",
    "Django",
    ".NET",
    "Addis Ababa",
  ],
  authors: [{ name: "Yosef Ashenafi" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Yosef Ashenafi — Senior Software Engineer",
    description:
      "Tech lead and full-stack engineer based in Addis Ababa. Backends, web apps, and mobile — for teams shipping real products.",
    siteName: "Yosef Ashenafi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yosef Ashenafi — Senior Software Engineer",
    description:
      "Tech lead and full-stack engineer based in Addis Ababa. Backends, web apps, and mobile — for teams shipping real products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
