import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { inter, jetbrains, publicsans } from "@/font";
import {
  SITE_URL,
  SITE_NAME,
  buildMetadata,
  personSchema,
  websiteSchema,
  organizationSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({
    title: SITE_NAME,
    path: "/",
    type: "profile",
  }),
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "Xs8KleUBiF04C_6zZ_MVSPKDIfiga_YGolK2r2N8_AI",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
  manifest: "/manifest.json",
};

const jsonLd = [personSchema(), websiteSchema(), organizationSchema()];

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
        {jsonLd.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </body>
    </html>
  );
}