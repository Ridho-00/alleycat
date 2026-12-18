"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/register", label: "01. REGISTRASI", badge: "OPEN" },
    { href: "/live", label: "02. LIVE SCORE", badge: "LIVE SSR" },
    { href: "/merch", label: "03. MERCH", badge: "DROPS" },
    { href: "/gallery", label: "04. GALERI", badge: "ARCHIVE" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FDFBF7] dark:bg-[#0A0A0A] border-b-4 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[0px_4px_0px_#0A0A0A] dark:shadow-[0px_4px_0px_#E9FA00] transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group transition-transform duration-100 hover:-translate-y-0.5"
        >
          <div className="w-10 h-10 md:w-12 md:h-12 relative border-3 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#E9FA00] shadow-[2px_2px_0px_#0A0A0A] dark:shadow-[2px_2px_0px_#E9FA00] flex items-center justify-center p-1">
            <Image
              src="/logo-alleycat.svg"
              alt="Khatulistiwa Alleycat Logo"
              width={40}
              height={40}
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="font-display font-black text-lg md:text-2xl uppercase tracking-tighter text-[#0A0A0A] dark:text-[#FDFBF7] leading-none block">
              KHATULISTIWA
            </span>
            <span className="font-mono text-xs font-black tracking-widest text-[#FF3366] leading-none block mt-0.5">
              ALLEYCAT // 2026
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  px-3.5 py-2 font-display font-black text-sm uppercase tracking-wider
                  border-3 border-[#0A0A0A] dark:border-[#FDFBF7] transition-all duration-100 ease-linear
                  ${
                    isActive
                      ? "bg-[#E9FA00] text-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] dark:shadow-[4px_4px_0px_#E9FA00] -translate-y-0.5"
                      : "bg-[#FDFBF7] dark:bg-[#181818] text-[#0A0A0A] dark:text-[#FDFBF7] hover:bg-[#E9FA00] hover:text-[#0A0A0A] hover:shadow-[3px_3px_0px_#0A0A0A] dark:hover:shadow-[3px_3px_0px_#E9FA00] hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                  }
                `}
              >
                <span>{link.label}</span>
              </Link>
            );
          })}

          {/* Marshal Access Button (Quick Portal) */}
          <Link
            href="/marshal-entry"
            className="ml-2 px-3 py-2 bg-[#0A0A0A] dark:bg-[#E9FA00] text-[#E9FA00] dark:text-[#0A0A0A] font-mono text-xs font-bold uppercase border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[3px_3px_0px_#FF3366] hover:bg-[#FF3366] hover:text-[#FDFBF7] transition-all duration-100"
            title="Portal Akses Marshal Jalanan"
          >
            ⚡ MARSHAL
          </Link>

          {/* Dark Mode Toggle */}
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Link
            href="/marshal-entry"
            className="px-2 py-1 bg-[#0A0A0A] dark:bg-[#E9FA00] text-[#E9FA00] dark:text-[#0A0A0A] font-mono text-xs font-black border-2 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[2px_2px_0px_#FF3366]"
          >
            ⚡ PIN
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-[#E9FA00] text-[#0A0A0A] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] active:translate-x-1 active:translate-y-1 active:shadow-none font-display font-black text-sm"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t-4 border-[#0A0A0A] dark:border-[#FDFBF7] bg-[#FDFBF7] dark:bg-[#121212] p-4 flex flex-col gap-3 shadow-[0px_8px_0px_#0A0A0A] dark:shadow-[0px_8px_0px_#E9FA00]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 bg-[#FFFFFF] dark:bg-[#1E1E1E] text-[#0A0A0A] dark:text-[#FDFBF7] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] font-display font-black text-base uppercase shadow-[3px_3px_0px_#0A0A0A] dark:shadow-[3px_3px_0px_#E9FA00] active:translate-x-1 active:translate-y-1"
            >
              <span>{link.label}</span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 bg-[#E9FA00] text-[#0A0A0A] border-2 border-[#0A0A0A]">
                {link.badge}
              </span>
            </Link>
          ))}
          <Link
            href="/marshal-entry"
            onClick={() => setMobileMenuOpen(false)}
            className="p-3 bg-[#0A0A0A] dark:bg-[#E9FA00] text-[#E9FA00] dark:text-[#0A0A0A] border-3 border-[#0A0A0A] dark:border-[#FDFBF7] font-mono font-black text-center text-sm uppercase shadow-[3px_3px_0px_#FF3366]"
          >
            ⚡ PORTAL MARSHAL CHECKPOINT (PIN ENTRY)
          </Link>
        </div>
      )}
    </header>
  );
};
