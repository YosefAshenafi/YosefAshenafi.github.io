import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});


export const metadata: Metadata = {
  // Share previews of project pages need full image URLs.
  metadataBase: new URL("https://yosefashenafi.github.io"),
  title: "Yosef Ashenafi | Senior Software Engineer",
  description:
    "Tech lead and full-stack engineer based in Addis Ababa. Backends, web apps, and mobile for teams shipping real products.",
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
    title: "Yosef Ashenafi | Senior Software Engineer",
    description:
      "Tech lead and full-stack engineer based in Addis Ababa. Backends, web apps, and mobile for teams shipping real products.",
    siteName: "Yosef Ashenafi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yosef Ashenafi | Senior Software Engineer",
    description:
      "Tech lead and full-stack engineer based in Addis Ababa. Backends, web apps, and mobile for teams shipping real products.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`} style={{ colorScheme: "dark" }}>
      <body>
        {children}
      </body>
    </html>
  );
}
