import type { Metadata } from "next";
import { Fraunces, Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import "../globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Mamasako Dashboard" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${poppins.variable}`}>
      <body className="min-h-dvh antialiased">
        {children}
        <Toaster theme="light" position="top-center" richColors />
      </body>
    </html>
  );
}
