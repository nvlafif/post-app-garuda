import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PostManager - Naufal",
  description:
    "Aplikasi Manajemen Post dengan Laravel Sanctum, Next.js App Router, dan DaisyUI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="winter">
      <body
        className={`${plusJakartaSans.className} min-h-screen bg-base-200/75 text-base-content flex flex-col`}
      >
        <AuthProvider>
          <Navbar />
          <main className="flex-1 container mx-auto px-4 sm:px-6 py-8 sm:py-10 max-w-5xl">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}