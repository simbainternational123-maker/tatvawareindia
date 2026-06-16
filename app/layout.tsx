import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tatvaware | End-to-End Custom Packaging Solutions",
    template: "%s | Tatvaware",
  },
  description:
    "Tatvaware delivers end-to-end packaging solutions — custom design, material sourcing, and production at scale — for hospitality brands and D2C businesses that value quality, consistency, and thoughtful design.",
  keywords: [
    "custom packaging",
    "packaging solutions",
    "D2C packaging",
    "hospitality packaging",
    "custom printed packaging",
    "packaging manufacturer Noida",
    "Tatvaware",
  ],
  authors: [{ name: "Tatvaware" }],
  creator: "Tatvaware",
  publisher: "Tatvaware",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Tatvaware",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Tatvaware",
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#1a1a1a",
              color: "#fff",
              borderRadius: "0.5rem",
              fontSize: "0.875rem",
            },
            success: { iconTheme: { primary: "#22c55e", secondary: "#fff" } },
            error: { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
          }}
        />
      </body>
    </html>
  );
}
