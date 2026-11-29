import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "RAYBUILD GROUP | Solar Energy & Civil Construction",
    template: "%s | RAYBUILD GROUP",
  },
  description:
    "RAYBUILD GROUP — Raybuild Solar and Raybuild Construction. Integrated clean-energy systems and turnkey civil, structural, waterproofing, and infrastructure solutions.",
  icons: {
    icon: "/logo/favicon.svg",
    apple: "/logo/favicon.svg",
  },
  openGraph: {
    title: "RAYBUILD GROUP | Solar Energy & Civil Construction",
    description:
      "RAYBUILD GROUP — Raybuild Solar and Raybuild Construction. Practical, sustainable clean-energy and construction solutions.",
    type: "website",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-[#0F172A] selection:bg-amber-400 selection:text-[#0F172A]"
      >
        {children}
      </body>
    </html>
  );
}
