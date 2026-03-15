import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import CustomCursor from "@/components/ui/custom-cursor";
import SystemGrid from "@/components/ui/system-grid";
import { ModalProvider } from "@/lib/modal-context"; // New Import

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Prassanna | Websites & Business Automation",
  description: "I build websites, dashboards, and automation systems for growing businesses.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-white dark:bg-black text-black dark:text-white flex flex-col min-h-screen relative`}>
        <ModalProvider> {/* Wrap everything in the Provider */}
          <CustomCursor />
          <SystemGrid />
          <Navbar />
          <div className="flex-grow relative z-10">
            {children}
          </div>
          <Footer />
        </ModalProvider>
      </body>
    </html>
  );
}