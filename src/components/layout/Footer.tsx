import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin, Linkedin, Instagram, Globe } from "lucide-react";
import { ProfileData } from "@/types/portfolio";

interface FooterProps {
  profile: ProfileData;
}

export const Footer: React.FC<FooterProps> = ({ profile }) => {
  return (
    <footer className="mt-32 border-t border-white/10 bg-dark-2 relative overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-theme/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Massive "Let's Talk" Callout */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-16 border-b border-white/10 gap-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-theme font-semibold block mb-2">
              Got A Project Or Collaboration In Mind?
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white">
              Let&apos;s Build <span className="text-theme">Together</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="btn-3"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link
              href="/admin"
              className="btn-2 !text-xs !py-3 !px-5"
            >
              <span>CMS Portal</span>
            </Link>
          </div>
        </div>

        {/* Middle Footer Details */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 py-16 border-b border-white/10">
          {/* Logo & Bio */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-dark border border-theme/40 flex items-center justify-center p-1">
                <Image
                  src="/logos/logo-rizz-white.png"
                  alt="Logo Rizz"
                  width={36}
                  height={36}
                  className="object-contain"
                />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white">
                {profile.brandName}<span className="text-theme">.</span>
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-md leading-relaxed">
              {profile.tagline}. Solusi terintegrasi antara pengelolaan sistem IT, performa aplikasi web, dan estetika visual modern.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-dark border border-white/10 flex items-center justify-center text-white/70 hover:text-theme hover:border-theme transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="w-9 h-9 rounded-full bg-dark border border-white/10 flex items-center justify-center text-white/70 hover:text-theme hover:border-theme transition-all"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
              <a
                href={`https://wa.me/62${profile.phone.replace(/[^0-9]/g, "").slice(1)}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-dark border border-white/10 flex items-center justify-center text-white/70 hover:text-theme hover:border-theme transition-all"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#home" className="hover:text-theme transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-theme transition-colors">About Muhammad Rifqi</a></li>
              <li><a href="#services" className="hover:text-theme transition-colors">Specialized Services</a></li>
              <li><a href="#portfolio" className="hover:text-theme transition-colors">Featured Projects</a></li>
              <li><a href="#experience" className="hover:text-theme transition-colors">Experience & Education</a></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-theme mt-0.5 shrink-0" />
                <span className="break-all">{profile.email}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-theme shrink-0" />
                <span>{profile.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-theme mt-0.5 shrink-0" />
                <span>{profile.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>
            © {new Date().getFullYear()} {profile.name} ({profile.brandName}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Built with Next.js, Framer Motion & Remotion 4.0</span>
            <Link href="/login" className="hover:text-theme underline">
              CMS Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
