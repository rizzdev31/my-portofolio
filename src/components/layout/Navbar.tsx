"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  Search,
} from "lucide-react";

interface NavbarProps {
  email?: string;
  phone?: string;
  address?: string;
  brandName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  email = "lensahati98@gmail.com",
  phone = "0878-3721-4927",
  address = "Gempol, Pasuruan - Sidoarjo",
  brandName = "RIZZ",
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top Bar - Hidden on small mobile */}
      <div className="hidden lg:block bg-dark-4 border-b border-white/5 py-2.5 text-xs text-white/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Enterprise IT & Creative Projects</span>
            <span className="text-white/30">•</span>
            <a
              href={`mailto:${email}`}
              className="text-theme hover:underline font-medium"
            >
              Hire Rifqi Baharis
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-theme" />
              <span>{email}</span>
            </a>
            <span className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-theme" />
              <span>{phone}</span>
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-theme" />
              <span>{address}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-dark/90 backdrop-blur-md border-b border-white/10 shadow-xl py-3.5"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-dark-2 border border-theme/40 flex items-center justify-center p-1 group-hover:border-theme transition-all duration-300">
              <Image
                src="/logos/logo-rizz-white.png"
                alt="Logo Rizz"
                width={36}
                height={36}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-wider text-white group-hover:text-theme transition-colors">
                RIZZ<span className="text-theme">.</span>
              </span>
              <span className="text-[10px] tracking-widest uppercase text-white/50 -mt-1">
                Portfolio & CMS
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-theme transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions & CMS Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="hidden sm:inline-flex btn-1 items-center gap-2 !py-2 !px-4 text-xs font-semibold"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>CMS Admin</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-dark-2 border border-white/10 text-white hover:text-theme md:hidden"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-dark-2 border-b border-white/10 px-6 py-6 animate-fadeIn">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-white/80 hover:text-theme py-2 border-b border-white/5"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 flex flex-col gap-3">
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-1 justify-center text-sm py-3"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enter CMS Dashboard</span>
                </Link>
                <div className="text-xs text-white/50 text-center pt-2">
                  Contact: {email}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
