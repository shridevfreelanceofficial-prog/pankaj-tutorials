import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/shared/FloatingCTA";
import { organizationSchema, localBusinessSchema } from "@/data/schema";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pankajtutorials.com"),
  title: {
    default: "Pankaj Tutorials | Top Coaching Classes in Nerul, Navi Mumbai",
    template: "%s | Pankaj Tutorials",
  },
  description:
    "Pankaj Tutorials — Expert coaching for SSC, HSC, ICSE & CBSE in Nerul, Navi Mumbai. Quality education, experienced faculty, regular assessments & excellent results.",
  keywords: [
    "Coaching Classes",
    "SSC Coaching",
    "HSC Coaching",
    "ICSE Coaching",
    "CBSE Coaching",
    "Tutorials Near Me",
    "Exam Preparation Classes",
    "Nerul coaching",
    "Navi Mumbai tuitions",
    "Pankaj Tutorials",
  ],
  authors: [{ name: "Pankaj Tutorials" }],
  creator: "Pankaj Tutorials",
  openGraph: {
    title: "Pankaj Tutorials | Top Coaching Classes in Nerul, Navi Mumbai",
    description:
      "Expert coaching for SSC, HSC, ICSE & CBSE. Quality education, experienced faculty, and a 100% board results track record.",
    url: "https://pankajtutorials.com",
    siteName: "Pankaj Tutorials",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/logo/logo.png",
        width: 1200,
        height: 630,
        alt: "Pankaj Tutorials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pankaj Tutorials | Top Coaching Classes in Nerul, Navi Mumbai",
    description:
      "Expert coaching for SSC, HSC, ICSE & CBSE. Quality education, experienced faculty, and a 100% board results track record.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://pankajtutorials.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-[72px]">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
