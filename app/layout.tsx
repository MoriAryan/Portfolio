import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getProfile } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DEFAULT_TITLE = "Mori Aryan | Software Systems & Deep Learning Researcher";
const DEFAULT_DESC =
  "Undergraduate CSE at SVNIT Surat. Machine learning researcher on ISRO-sponsored hyperspectral imaging, and developer of full-stack production systems.";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const title = profile?.seo?.title || DEFAULT_TITLE;
  const description = profile?.seo?.description || DEFAULT_DESC;

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://moriaryan.com"),
    title,
    description,
    icons: {
      icon: "/logo.png",
      shortcut: "/logo.png",
      apple: "/logo.png",
    },
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: profile?.seo?.ogImage || "/logo.png",
          width: 1000,
          height: 1000,
          alt: "Mori Aryan Insignia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [profile?.seo?.ogImage || "/logo.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#08080a] text-slate-200`}
      >
        {children}
      </body>
    </html>
  );
}
