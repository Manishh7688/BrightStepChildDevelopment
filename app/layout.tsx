import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import ClientLayout from "@/components/ClientLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://brightstepschilddevelopmentcentre.com"),
  title: {
    default: "Bright Steps Child Development & Speech Therapy Centre | Bhilwara",
    template: "%s | Bright Steps Bhilwara",
  },
  description: "Bright Steps Child Development & Speech Therapy Centre in Bhilwara. Comprehensive child therapy: Speech, OT, ABA, Physiotherapy, Psychology, Hearing & Audiology (BERA, Newborn Screening). Free milestone checker + teletherapy.",
  keywords: [
    "speech therapy Bhilwara",
    "child development centre Bhilwara",
    "occupational therapy",
    "ABA therapy Bhilwara",
    "autism therapy",
    "hearing test Bhilwara",
    "newborn hearing screening",
    "speech therapy for kids",
    "child psychologist Bhilwara",
    "early intervention therapy",
    "developmental delay treatment",
    "Bright Steps Bhilwara",
  ],
  authors: [{ name: "Bright Steps Child Development Centre" }],
  openGraph: {
    title: "Bright Steps Child Development & Speech Therapy Centre | Bhilwara",
    description: "Expert speech, occupational, ABA & developmental therapy for children in Bhilwara. Compassionate, evidence-based care.",
    images: [{ url: "/logo-white.png" }],
  },
  icons: {
    icon: "/logo-white.png",
    shortcut: "/logo-white.png",
    apple: "/logo-white.png",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ClientLayout>{children}</ClientLayout>
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
