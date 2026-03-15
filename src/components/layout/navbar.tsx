"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useModals } from "@/lib/modal-context";

const Navbar = () => {
  // We extract the open function from our context
  const { openBookingModal } = useModals();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="flex items-center justify-between w-full max-w-5xl px-6 py-3 bg-white/70 dark:bg-black/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-full shadow-lg">
        {/* Logo Section */}
        <Link href="/" className="text-sm font-black tracking-[0.2em] uppercase">
          PRASSANNA
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#framework" className="text-[10px] font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">
            Services
          </Link>
          <Link href="#case-studies" className="text-[10px] font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">
            Work
          </Link>
          <Link href="#process" className="text-[10px] font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">
            Process
          </Link>
          <Link href="#about" className="text-[10px] font-bold uppercase tracking-widest hover:text-blue-600 transition-colors">
            About
          </Link>
        </div>

        {/* CTA Button - Now connected to the modal */}
        <div>
          <Button 
            onClick={openBookingModal}
            size="sm" 
            className="rounded-full px-5 text-[10px] uppercase tracking-wider font-bold"
          >
            Book Call
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;