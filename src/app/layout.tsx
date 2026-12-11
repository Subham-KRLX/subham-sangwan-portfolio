import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://subham-sangwan-portfolio-kappa.vercel.app"),
  title: {
    default: "Subham Sangwan | Open-source and full-stack developer",
    template: "%s | Subham Sangwan",
  },
  description:
    "Subham Sangwan fixes open-source software and builds things for the web. 60+ pull requests merged into Apache and Microsoft projects.",
  keywords: [
    "Subham Sangwan",
    "product manager intern",
    "full-stack developer",
    "open-source contributor",
    "React developer",
    "Next.js developer",
  ],
  authors: [{ name: "Subham Sangwan" }],
  creator: "Subham Sangwan",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Subham Sangwan | Open-source and full-stack developer",
    description:
      "60+ pull requests merged into Apache and Microsoft projects, and the things I built along the way.",
    siteName: "Subham Sangwan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subham Sangwan | Open-source and full-stack developer",
    description:
      "60+ pull requests merged into Apache and Microsoft projects, and the things I built along the way.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body className="antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
