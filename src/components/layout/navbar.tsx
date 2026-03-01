"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="flex items-center justify-between w-full max-w-5xl px-6 py-3 bg-white/70 dark:bg-black/70 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-full shadow-lg">
        {/* Logo Section */}
        <Link href="/" className="text-sm font-bold tracking-tighter">
          SYSTEMS <span className="text-gray-500">SPEC</span>
        </Link>

        {/* Navigation Links - Hidden on mobile, visible on desktop */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="#problem" className="text-xs font-medium uppercase tracking-widest hover:text-gray-500 transition-colors">
            Problem
          </Link>
          <Link href="#framework" className="text-xs font-medium uppercase tracking-widest hover:text-gray-500 transition-colors">
            Framework
          </Link>
          <Link href="#case-studies" className="text-xs font-medium uppercase tracking-widest hover:text-gray-500 transition-colors">
            Success
          </Link>
          <Link href="#process" className="text-xs font-medium uppercase tracking-widest hover:text-gray-500 transition-colors">
            Process
          </Link>
        </div>

        {/* CTA Button */}
        <div>
          <Button size="sm" variant="primary">
            Book Call
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;