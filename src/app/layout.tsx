import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  metadataBase: new URL("https://dothp.vercel.app/"),
  title: "Harsh Prajapati | Web Developer Portfolio",
  description:
    "Harsh Prajapati's personal portfolio. A unique VS Code themed web developer portfolio showcasing projects, skills, and experience.",
  keywords: [
    "Harsh Prajapati",
    "Web Developer",
    "Portfolio",
    "React",
    "TypeScript",
    "VS Code Theme",
    "Frontend Developer",
    "DotHP",
  ],
  authors: [{ name: "Harsh Prajapati" }],
  robots: { index: true, follow: true },
  verification: {
    google: "Xs8KleUBiF04C_6zZ_MVSPKDIfiga_YGolK2r2N8_AI",
  },
  openGraph: {
    type: "website",
    url: "https://dothp.vercel.app/",
    title: "Harsh Prajapati | Web Developer Portfolio",
    description:
      "Harsh Prajapati's personal portfolio. A unique VS Code themed web developer portfolio showcasing projects, skills, and experience.",
    images: [{ url: "/images/dothp-logo.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Prajapati | Web Developer Portfolio",
    description:
      "Harsh Prajapati's personal portfolio. A unique VS Code themed web developer portfolio showcasing projects, skills, and experience.",
    images: ["/images/dothp-logo.png"],
  },
  icons: [{ rel: "icon", url: "/images/dothp-logo.png" }],
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e1e1e",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="h-full overflow-hidden">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}