import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/ui/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kundhan — Senior Data Engineer & AI Systems Builder",
    template: "%s | Kundhan",
  },
  description:
    "Senior Data Science Engineer specializing in large-scale data pipelines, GCP, and production GenAI systems. 5 years building event-driven data platforms and RAG applications serving 10+ airlines.",
  keywords: [
    "Data Engineer",
    "GCP",
    "BigQuery",
    "Apache Spark",
    "RAG",
    "Generative AI",
    "Vertex AI",
    "Dataflow",
    "Airflow",
    "Python",
    "Data Pipeline",
    "Machine Learning",
  ],
  authors: [{ name: "Kundhan" }],
  creator: "Kundhan",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Kundhan — Senior Data Engineer & AI Systems Builder",
    description:
      "Building large-scale data pipelines and GenAI systems on GCP. 5 years across Sabre, TransUnion, and Accenture.",
    siteName: "Kundhan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kundhan — Senior Data Engineer",
    description:
      "Building large-scale data pipelines and GenAI systems on GCP.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans min-h-screen bg-background text-foreground`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
