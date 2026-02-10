'use client';

import React from 'react';
import { Mail, Linkedin } from 'lucide-react';

/**
 * Footer Component - High-Contrast Executive Style
 * Theme: Off-White (#F9F8F6) with Deep Espresso (#34271E)
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F9F8F6] text-[#34271E] border-t border-[#34271E]/10 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_bottom,_rgba(52,39,30,0.03),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-8 py-16 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          
          {/* Left - Brand/Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xs uppercase tracking-[0.3em] font-black text-[#34271E]">
              Demi Elvire Rudolph
            </span>
            <div className="text-[10px] text-[#34271E]/50 font-medium tracking-wider">
              © {currentYear} — All rights reserved. Built for Excellence.
            </div>
          </div>

          {/* Center - Decorative Element */}
          <div className="hidden lg:block h-px w-24 bg-gradient-to-r from-transparent via-[#34271E]/20 to-transparent" />

          {/* Right - Social Links */}
          <div className="flex gap-8">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 text-[#34271E]/60 hover:text-[#34271E] transition-all duration-300 text-xs font-bold uppercase tracking-widest"
            >
              <div className="w-8 h-8 flex items-center justify-center rounded-full border border-[#34271E]/10 group-hover:border-[#34271E] group-hover:bg-[#34271E] group-hover:text-white transition-all duration-500">
                <Linkedin className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

            <a
              href="mailto:demi@deenpropertiesuae.com"
              className="group flex items-center gap-3 text-[#34271E]/60 hover:text-[#34271E] transition-all duration-300 text-xs font-bold uppercase tracking-widest"
            >
              <div className="w-8 h-8 flex items-center justify-center rounded-full border border-[#34271E]/10 group-hover:border-[#34271E] group-hover:bg-[#34271E] group-hover:text-white transition-all duration-500">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">Email</span>
            </a>
          </div>
        </div>

        {/* Bottom Decorative Line */}
        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-[#34271E]/10 to-transparent" />
      </div>
    </footer>
  );
}