import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: " PLTU Suralaya - Reliability Simulator Dashboard",
  description:
    "Dashboard Simulasi Keandalan Pembangkit Listrik untuk PLTU Suralaya — pantau ketersediaan, downtime, dan jadwal pemeliharaan.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/lightning.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/lightning.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/lightning.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/lightning.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
