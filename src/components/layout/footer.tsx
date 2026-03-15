import React from "react";
import Link from "next/link";
import { Linkedin, Twitter, Github } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-gray-100 dark:border-gray-900 bg-white dark:bg-black">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Branding - Updated to Prassanna and new Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="text-sm font-black tracking-[0.2em] uppercase mb-2">
              PRASSANNA
            </Link>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Websites & Business Automation Specialist.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <Link 
              href="#" 
              className="text-gray-400 hover:text-blue-600 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </Link>
            <Link 
              href="#" 
              className="text-gray-400 hover:text-blue-400 transition-colors"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </Link>
            <Link 
              href="#" 
              className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </Link>
          </div>

          {/* Copyright */}
          <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            © {currentYear} — ALL RIGHTS RESERVED.
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;