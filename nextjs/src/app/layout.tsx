import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "PostManager - Laravel & Next.js CRUD",
  description:
    "Aplikasi Manajemen Post dengan Laravel Sanctum, Next.js App Router, dan DaisyUI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="corporate">
      <body className="min-h-screen bg-base-200 flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 container mx-auto px-4 py-8 max-w-5xl">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}