import "@/styles/globals.css";
import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Providers from "./Providers";

export const metadata: Metadata = {
  title: "Auth + RBAC Demo",
  description: "Next.js + NextAuth + Prisma + PostgreSQL",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-gray-50 text-gray-800">
        <Providers>
          <Navbar />
          <main className="container mx-auto p-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
