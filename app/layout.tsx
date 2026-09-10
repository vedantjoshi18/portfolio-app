import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import PillNavbar from "@/components/ui/PillNavbar";
import CommandPalette from "@/components/ui/CommandPalette";
import SceneBackground from "@/components/3d/SceneBackground";
import { profile } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

const title = `${profile.name} — ${profile.role}`;
const description =
  "Full-stack engineer and AI/ML student at Christ University, Bangalore. I build intelligent systems, immersive 3D interfaces, and platforms people actually use — open to internships and collaborations.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.name}`,
  },
  description,
  keywords: [
    "Vedant Joshi",
    "full-stack developer",
    "AI/ML engineer",
    "Next.js developer",
    "Three.js",
    "Christ University",
    "portfolio",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    title,
    description,
    siteName: `${profile.name} — Portfolio`,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: "Full-Stack Engineer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Christ University, Bangalore",
  },
  knowsAbout: ["Full-Stack Development", "AI/ML", "Cybersecurity", "IoT", "Three.js"],
  sameAs: [profile.social.github, profile.social.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} font-sans antialiased text-foreground noise`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SceneBackground />
        <SmoothScrollProvider>
          <CustomCursor />
          <CommandPalette />
          <PillNavbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
