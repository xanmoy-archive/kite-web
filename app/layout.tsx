import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Kite for Gmail — Your mail. Your desktop.",
    template: "%s · Kite for Gmail",
  },

  description:
    "A lightweight, open-source Gmail desktop client built with Rust and Tauri.",

  generator: "Kite",

  openGraph: {
    title: "Kite for Gmail — Your mail. Your desktop.",
    description:
      "A lightweight, open-source Gmail desktop client built with Rust and Tauri.",
    type: "website",
  },

  icons: {
    icon: [
      {
        url: "/icons/icon-16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/icons/icon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/icons/icon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],

    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#080A0D",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        {children}

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}