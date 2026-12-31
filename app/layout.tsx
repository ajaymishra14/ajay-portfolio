import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ajay-portfolio-rosy-two.vercel.app"),
  title: {
    default: "Ajay Mishra — Software Developer & Independent Builder",
    template: "%s | Ajay Mishra",
  },
  description:
    "Ajay Mishra is a Computer Science Engineering student and independent software builder exploring AI, full-stack products, programming languages and applied technology.",
  keywords: [
    "Ajay Mishra",
    "Software Developer",
    "AI and Machine Learning",
    "Full-Stack Development",
    "NOVA Programming Language",
    "CampusAdda",
    "AX Chat",
    "Vishwakarma AI",
  ],
  openGraph: {
    type: "website",
    url: "https://ajay-portfolio-rosy-two.vercel.app",
    title: "Ajay Mishra — Software Developer & Independent Builder",
    description: "Projects and experiments across AI, software engineering and applied technology.",
    siteName: "Ajay Mishra",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Mishra — Software Developer & Independent Builder",
    description: "Projects and experiments across AI, software engineering and applied technology.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
