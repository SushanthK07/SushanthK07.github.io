import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";
import { SpotlightTracker } from "@/components/spotlight-tracker";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}` },
  description: profile.tagline,
  authors: [{ name: profile.name, url: profile.siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: profile.name,
    description: profile.tagline,
    url: profile.siteUrl,
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.tagline },
};

export const viewport: Viewport = {
  themeColor: "#07090d",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: profile.siteUrl,
    image: `${profile.siteUrl}/sushanth.jpg`,
    email: `mailto:${profile.email}`,
    worksFor: { "@type": "Organization", name: "needl.ai", url: "https://needl.ai" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "National Institute of Technology Karnataka, Surathkal" },
      { "@type": "CollegeOrUniversity", name: "Visvesvaraya National Institute of Technology, Nagpur" },
    ],
    knowsAbout: ["React", "Next.js", "TypeScript", "Core Web Vitals", "Node.js", "Model Context Protocol", "AI-assisted development"],
    sameAs: [profile.links.github, profile.links.linkedin, profile.links.medium],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface-2 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <div aria-hidden className="bg-grid" />
        <div aria-hidden className="bg-glow" />
        <Header />
        <main id="main" className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          {children}
        </main>
        <Footer />
        <CommandPalette />
        <SpotlightTracker />
        <JsonLd data={personSchema} />
      </body>
    </html>
  );
}
