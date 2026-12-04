"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { InteractiveLanyard } from "@/components/ui/InteractiveLanyard";
import { ParticleOrb3D } from "@/components/ui/ParticleOrb3D";
import { ProjectSlider3D } from "@/components/home/ProjectSlider3D";
import { ServicePackagesMotion } from "@/components/home/ServicePackagesMotion";
import { SocialMediaEcosystem } from "@/components/home/SocialMediaEcosystem";
import { BrandMarquee } from "@/components/home/BrandMarquee";
import { BLOG_POSTS } from "@/data/blogPosts";
import { Preloader } from "@/components/ui/Preloader";
import {
  HeroTitleKinetic,
  TextAiScramble,
  TextWordFlipper,
  TextSlideWords,
  TextRotate3D,
  SubtitleAnimated,
  AnimatedCounter,
} from "@/components/ui/AnimatedText";
import { PortfolioData } from "@/types/portfolio";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState<{
    type: "idle" | "sending" | "success" | "error";
    text?: string;
  }>({ type: "idle" });
  const lanyardSectionRef = useRef<HTMLElement | null>(null);
  const lanyardSlotRef = useRef<HTMLDivElement | null>(null);

  const rawPhone = (portfolioData?.profile?.phone || "0878-3721-4927").replace(/\D/g, "");
  const normalizedWaNumber = rawPhone.startsWith("0")
    ? `62${rawPhone.slice(1)}`
    : rawPhone.startsWith("62")
      ? rawPhone
      : `62${rawPhone}`;
  const whatsappCollabUrl = `https://wa.me/${normalizedWaNumber}?text=${encodeURIComponent(
    "Halo Rifqi, saya tertarik untuk kolaborasi proyek."
  )}`;

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Profile", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#portfolio" },
    { label: "Experience", href: "#experience" },
    { label: "Insights", href: "#blog" },
    { label: "Contact", href: "#contact" },
  ];

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus({ type: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          subject: "Konsultasi dari Let's Talk",
          message: contactForm.message.trim(),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setContactStatus({
          type: "error",
          text: json?.error || "Gagal mengirim pesan. Silakan coba lagi.",
        });
        return;
      }
      setContactStatus({
        type: "success",
        text: "Pesan terkirim. Kami akan segera menghubungi Anda.",
      });
      setContactForm({ name: "", email: "", message: "" });
    } catch {
      setContactStatus({
        type: "error",
        text: "Koneksi gagal. Silakan hubungi langsung via WhatsApp atau email.",
      });
    }
  };

  // Fetch portfolio data for live dynamic Remotion sync
  useEffect(() => {
    fetch("/api/portfolio")
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (d) setPortfolioData(d);
      })
      .catch(() => { });
  }, []);

  // Handle sticky header & smooth anchor links
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Smooth scroll for anchor clicks
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute("href");
      if (href && href.length > 1 && href.startsWith("#")) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          const offsetTop = el.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
          setMobileMenuOpen(false);
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  return (
    <>
      {/*================================
          PRELOADER (Reference Design)
      =================================*/}
      <Preloader />

      {/*============================
       =            Header            =   
       =============================*/}
      <div className="header-1-topbar d-none d-xl-block">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-5">
              <p className="mb-0 text-truncate">
                Muhammad Nur Rifqi Baharis (RIZZ) • IT Systems &amp; Digital Solutions
                <a href="#contact" className="ms-2 font-semibold">Consult Now</a>
              </p>
            </div>
            <div className="col-md-7 flex-end">
              <div className="header-1-topbar-list">
                <ul className="mb-0">
                  <li>
                    <a href="mailto:rizzwork31@gmail.com">
                      <i className="fa-regular fa-envelope"></i>
                      rizzwork31@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href={whatsappCollabUrl} target="_blank" rel="noopener noreferrer">
                      <i className="fa-brands fa-whatsapp"></i>
                      0878-3721-4927
                    </a>
                  </li>
                  <li>
                    <p className="mb-0">
                      <i className="fa-regular fa-map-pin"></i>
                      Pasuruan - Sidoarjo, Jatim
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <header className={`main-header fixed-header header-1 ${isSticky ? "sticky" : ""}`}>
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            {/* Clean Single Logo (Seamlessly blended, no box) */}
            <div className="logo py-1">
              <Link href="/" className="d-inline-flex align-items-center text-decoration-none">
                <img
                  id="navbar-logo"
                  src="/logos/logo-rizz-white.png"
                  alt="RIZZ"
                  className="navbar-brand-logo"
                  style={{
                    height: isSticky ? "40px" : "48px",
                    width: "auto",
                    objectFit: "contain",
                    mixBlendMode: "screen",
                    transition:
                      "height 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.35s ease, filter 0.6s ease, transform 0.6s ease",
                  }}
                />
              </Link>
            </div>

            <div className="d-flex align-items-center">
              {/* Desktop Menu */}
              <div className="d-none d-xl-block main-menu">
                <nav className="navbar-nav m-auto" id="navbarNav" aria-label="Main Navigation">
                  <ul className="mb-0 d-flex align-items-center gap-4">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <a href={item.href}>{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              {/* Search Trigger Button */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="search-btn cf-ml-40 bg-transparent border-0 text-white p-2"
                aria-label="Search"
                style={{ cursor: "pointer" }}
              >
                <i className="fa-regular fa-magnifying-glass fs-5"></i>
              </button>

              {/* Collaboration WhatsApp CTA */}
              <a
                href={whatsappCollabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-1 cf-ml-25 d-none d-sm-inline-flex text-decoration-none"
              >
                Start Collaboration <i className="fa-regular fa-arrow-up-right ms-1"></i>
              </a>

              {/* Mobile / Tablet Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="toggle-sidebar cf-ml-20 bg-transparent border-0 p-2 d-xl-none"
                aria-label="Toggle navigation menu"
                style={{ cursor: "pointer" }}
              >
                <div className="toggle">
                  <span></span>
                  <span></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <>
          <div
            className="mobile-menu-overlay"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="mobile-menu-drawer p-4 text-white">
            <div className="d-flex align-items-center justify-content-between pb-3 border-bottom border-white/10 mb-4">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <img
                  src="/logos/logo-rizz-white.png"
                  alt="RIZZ"
                  style={{ height: "40px", width: "auto", objectFit: "contain", mixBlendMode: "screen" }}
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-transparent border-0 text-white fs-4 p-1"
                aria-label="Close menu"
                style={{ cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <ul className="list-unstyled space-y-3 fs-6 flex-grow-1">
              {navItems.map((item) => (
                <li key={item.href} className="py-2 border-bottom border-white/5">
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-white text-decoration-none d-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="py-2 border-bottom border-white/5">
                <Link
                  href="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-theme text-decoration-none d-block font-semibold"
                >
                  All Articles &amp; Blog
                </Link>
              </li>
            </ul>

            <div className="pt-4 border-top border-white/10 space-y-3">
              <a
                href={whatsappCollabUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-1 w-100 justify-content-center text-decoration-none text-center d-flex"
              >
                Hubungi untuk Kolaborasi
              </a>
              <div className="text-xs text-white/55 text-center pt-2">
                rizzwork31@gmail.com • 0878-3721-4927
              </div>
            </div>
          </div>
        </>
      )}

      {/* Search Popup Modal */}
      {searchOpen && (
        <div className="search-popup d-block" style={{ opacity: 1, visibility: "visible" }}>
          <div className="search-popup-overlay" onClick={() => setSearchOpen(false)}></div>
          <div className="search-popup-content">
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="close-search bg-transparent border-0 text-white"
              aria-label="Close search"
            >
              <i className="fa-regular fa-times"></i>
            </button>
            <div className="search-popup-form-container">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const q = searchQuery.toLowerCase();
                  setSearchOpen(false);
                  if (q.includes("blog") || q.includes("artikel") || q.includes("laravel") || q.includes("rust") || q.includes("php") || q.includes("bundle")) {
                    window.location.href = "/blog";
                  } else if (q.includes("layanan") || q.includes("service") || q.includes("paket") || q.includes("harga")) {
                    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                  } else if (q.includes("pengalaman") || q.includes("experience")) {
                    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari Projects, Services, atau Artikel..."
                />
                <button type="submit" aria-label="Cari">
                  <i className="fa-regular fa-magnifying-glass"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <div id="scrollsmoother-container">
        {/*============================
         =            Banner            =   
         =============================*/}
        <section className="banner-1 position-relative overflow-hidden" id="home">
          {/* Interactive Orange 3D Particle Sphere (Motion.dev Hero Inspired) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -right-14 sm:-right-8 md:right-[-2%] -translate-y-1/2 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] lg:w-[680px] lg:h-[680px] xl:w-[760px] xl:h-[760px] opacity-65 md:opacity-95"
            style={{ zIndex: 1 }}
          >
            <ParticleOrb3D className="w-full h-full" />
          </div>

          <div className="container position-relative" style={{ zIndex: 2 }}>
            <div className="row align-items-center">
              <div className="col-12">
                <div className="banner-1-content">
                  {/* Morphing Capability Badge */}
                  <div className="mb-3">
                    <TextWordFlipper
                      prefix="Specialized in:"
                      words={[
                        "AI Workflow & Automation",
                        "Next.js & Fullstack Web",
                        "IT Infrastructure & Network",
                        "Kinetic Motion Dynamics",
                      ]}
                    />
                  </div>

                  <HeroTitleKinetic text="Rizz Dev" as="h2" delay={0.1} />

                  <div className="d-flex align-items-center cf-mt-sm-20 cf-mt-50">
                    <img
                      src="/img/arrow-top-icon.png"
                      className="banner-1-icon"
                      alt="Arrow Icon"
                    />
                    <TextAiScramble
                      text="AI Eksekutor"
                      as="h1"
                      delay={300}
                      duration={1100}
                      glow={true}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="banner-1-footer">
              <div className="row align-items-center cf-gap-md-20">
                <div className="col-xxl-5 col-md-7">
                  <p className="mb-0">
                    Muhammad Nur Rifqi Baharis — S1 Informatika UMSIDA. Berfokus pada pengelolaan infrastruktur sistem IT, pengembangan web modern, branding visual, dan motion graphics.
                  </p>
                </div>
                <div className="col-xxl-7 col-md-5 flex-md-end">
                  <div className="d-flex align-items-center gap-3 flex-wrap">
                    <a href="#about" className="btn-2 text-decoration-none">
                      Learn More <i className="metech-arrow-right"></i>
                    </a>
                    <a
                      href={whatsappCollabUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-1 text-decoration-none"
                    >
                      Open Collaboration <i className="fa-regular fa-arrow-up-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*================================
         =   INTERACTIVE 3D LANYARD SHOWCASE  =
         =================================*/}
        <section
          ref={lanyardSectionRef}
          className="position-relative overflow-hidden"
          id="lanyard-showcase"
          style={{
            backgroundColor: "#0d0d0d",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Full-section frameless 3D lanyard emerging directly from the top seam */}
          <InteractiveLanyard
            containerRef={lanyardSectionRef}
            anchorSlotRef={lanyardSlotRef}
            accentColor={portfolioData?.bannerConfig?.accentColor || "#ff6a16"}
            brandLogoSrc="/logos/logo-rizz-white.png"
            darkCardSrc="/lanyard/card-1.webp"
            lightCardSrc="/lanyard/card-2.webp"
          />

          <div className="container position-relative">
            <div className="row align-items-center">
              <div
                className="col-lg-5 py-16 lg:py-24 position-relative"
                style={{ zIndex: 20 }}
              >
                <SubtitleAnimated text="Full Stack Architecture & Network Infrastructure" />
                <TextSlideWords
                  as="h2"
                  className="section-title"
                  text="Muhammad Nur Rifqi Baharis: As Fullstack and IT Consultant."
                  highlightWord="Muhammad Nur Rifqi Baharis"
                />
                <p className="mt-3 text-white/70" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                  Saya membantu bisnis bekerja lebih efisien lewat pengembangan aplikasi yang cepat, rapi, dan terintegrasi. Sebagai Full-Stack Engineer, saya menerjemahkan kebutuhan bisnis menjadi solusi digital yang mempermudah alur kerja Anda.
                </p>

                <div className="d-flex flex-wrap gap-2 mt-3 mb-4">
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/80 font-mono">
                    Full Stack Next.js
                  </span>
                  <span className="px-2.5 py-1 rounded bg-theme/10 border border-theme/30 text-xs text-theme font-mono font-bold">
                    MikroTik &amp; Routing
                  </span>
                  <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/80 font-mono">
                    Server Lab Admin
                  </span>
                </div>

                <div className="mt-4">
                  <a
                    href={whatsappCollabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-1 text-decoration-none"
                  >
                    Hubungi untuk Kolaborasi <i className="fa-regular fa-arrow-up-right"></i>
                  </a>
                </div>
              </div>

              {/* Open frameless stage for the hanging 3D lanyard */}
              <div className="col-lg-7 pointer-events-none">
                <div
                  ref={lanyardSlotRef}
                  className="w-full h-[460px] sm:h-[540px] lg:h-[700px] border-t border-white/10 lg:border-t-0"
                />
              </div>
            </div>
          </div>
        </section>

        {/*============================
         =            About             =   
         =============================*/}
        <section className="mt-200 pb-200" id="about">
          <div className="container">
            <div className="row">
              <div className="col-xxl-4 col-lg-3">
                <img
                  src="/img/arrow-top-icon-2.png"
                  className="about-icon d-none d-lg-block"
                  alt=""
                />
              </div>
              <div className="col-xxl-7 col-lg-9 flex-end">
                <div>
                  <SubtitleAnimated text="About Muhammad Nur Rifqi Baharis" />
                  <TextSlideWords
                    as="h2"
                    className="section-title"
                    text="Mengintegrasikan Infrastruktur IT Handal dengan sentuhan kreatif & visual modern untuk solusi digital berkelanjutan."
                    highlightWord="sentuhan kreatif"
                  />
                </div>
              </div>
            </div>

            <div className="row cf-mt-80 cf-gap-lg-30">
              <div className="col-lg-5 mb-4 mb-lg-0">
                <p style={{ lineHeight: "1.8", color: "rgba(255, 255, 255, 0.78)" }}>
                  Saya merupakan mahasiswa S1 Informatika Universitas Muhammadiyah Sidoarjo yang memiliki minat dan fokus pada bidang Informasi Teknologi, desain visual, branding, serta pengembangan media kreatif. Aktif bekerja dan berkembang dalam lingkungan teknologi dan kreatif membuat saya terbiasa untuk terus belajar, beradaptasi, serta meningkatkan kemampuan dalam menciptakan solusi yang inovatif dan bermanfaat.
                </p>
              </div>
              <div className="col-lg-7">
                <div className="about-counter-container">
                  <div className="counter-item">
                    <h4>
                      <AnimatedCounter target={4} suffix="+" />
                    </h4>
                    <p>Years Experience</p>
                  </div>
                  <div className="counter-item">
                    <h4>
                      <AnimatedCounter target={45} suffix="+" />
                    </h4>
                    <p>Projects Completed</p>
                  </div>
                  <a href="#services" className="btn-2 text-decoration-none">
                    My Services <i className="metech-arrow-right"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*============================
         =   Smooth Brand Slider Track  =   
         =============================*/}
        <BrandMarquee />

        {/*============================
         =           Services           =   
         =============================*/}
        <section
          className="pt-130 pb-130"
          id="services"
          style={{ backgroundColor: "#0a0a0a" }}
        >
          <div className="container">
            <div className="row align-items-end cf-gap-lg-30 mb-5 max-w-5xl mx-auto">
              <div className="col-lg-7">
                <SubtitleAnimated text="Simple Service, Besar Keuntungan" />
                <TextSlideWords
                  as="h2"
                  className="section-title mb-0"
                  text="Bangun Bisnis lebih Mudah dan Terverifikasi"
                  highlightWord="Mudah dan Terverifikasi"
                />
              </div>
              <div className="col-lg-5">
                <p className="mb-3 text-white/70" style={{ fontSize: "15px", lineHeight: "1.65" }}>
                  Alurnya ringkas: konsultasikan kebutuhan Anda, deal, dan langsung jalan. Tersedia gratis hosting awal hingga upgrade spesifikasi sesuai kesepakatan.
                </p>
                <a href="#portfolio" className="btn-2 text-decoration-none">
                  View All Projects <i className="metech-arrow-right"></i>
                </a>
              </div>
            </div>

            <ServicePackagesMotion whatsappNumber={normalizedWaNumber} />
          </div>
        </section>

        {/*============================
         =        Showcase Banner     =   
         =============================*/}
        <section
          className="relative w-full overflow-hidden bg-black border-y border-white/10"
          id="showcase-banner"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/uploads/video-reel-banner.webp"
            className="w-full h-auto max-h-[753px] object-contain mx-auto block"
            alt="Showcase Aplikasi AI, HifzTech, dan Annur Smart System bersama Rifqi Baharis"
          />
        </section>

        {/*============================
         =   Smooth Kinetic Marquee 1   =   
         =============================*/}
        <section className="marquee overflow-hidden" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
          <div className="marquee-container">
            <div className="marquee_animi">
              <h4 className="text-stroke">Client Work</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">IT Systems</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our Portfolio</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Motion Graphics</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Web Engineering</h4>
              <i className="metech-star"></i>
              {/* Duplicated for seamless infinite loop */}
              <h4 className="text-stroke">Client Work</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">IT Systems</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our Portfolio</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Motion Graphics</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Web Engineering</h4>
              <i className="metech-star"></i>
            </div>
          </div>
        </section>

        {/*============================
         =     Project 3D Slider      =   
         =============================*/}
        <section id="portfolio" className="pb-130 overflow-hidden">
          <div className="container">
            <div className="row align-items-end cf-gap-lg-30 mb-5">
              <div className="col-lg-7">
                <SubtitleAnimated text="Our Projects" />
                <TextSlideWords
                  as="h2"
                  className="section-title mb-0"
                  text="What we create for our digital customers"
                  highlightWord="digital customers"
                />
              </div>
              <div className="col-lg-5">
                <p className="mb-0 text-white/75" style={{ fontSize: "15px", lineHeight: "1.7" }}>
                  Websites and products that help startups and innovative institutions gain more exposure. We are experts in crafting bold visuals, distinctive brand identities, and reliable IT architecture.
                </p>
              </div>
            </div>

            <ProjectSlider3D projects={portfolioData?.projects} />
          </div>
        </section>

        {/*========================================
         =  Social Media & Publication Ecosystem  =   
         =========================================*/}
        <SocialMediaEcosystem
          instagramUrl="https://www.instagram.com/rizzstd31/"
          tiktokUrl="https://www.tiktok.com/@qiiaw31?is_from_webapp=1&sender_device=pc"
          linkedinUrl="https://www.linkedin.com/in/rifqibaharis/"
        />

        {/*============================
         =         Experience           =   
         =============================*/}
        <section className="mt-200" id="experience">
          <div className="container">
            <div className="row align-items-center g-4 g-lg-5">
              <div className="col-lg-6 position-relative z-2">
                <SubtitleAnimated text="Professional Experience" />
                <TextSlideWords
                  as="h2"
                  className="section-title"
                  text="Proven Track Record in IT Systems & Visual Design."
                  highlightWord="IT Systems"
                />
                <div className="mt-4">
                  <a
                    href="/CV Terbaru 1.pdf"
                    download="CV-Muhammad-Nur-Rifqi-Baharis.pdf"
                    className="btn-2 color-theme-1 border-color-theme-1 text-decoration-none"
                  >
                    Download Full CV <i className="metech-arrow-right"></i>
                  </a>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="rounded-[24px] bg-[#141418] border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-stretch gap-5 shadow-2xl">
                  <div className="w-[160px] sm:w-[175px] aspect-[3/4] flex-shrink-0 rounded-[18px] overflow-hidden border border-white/15 bg-[#0c0c0f]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="w-full h-full object-cover object-top"
                      src="/uploads/exp-profile-portrait.webp"
                      alt="Muhammad Nur Rifqi Baharis"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between text-center sm:text-start">
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-[#ff6a16]/15 border border-[#ff6a16]/35 text-[#ff6a16] text-xs font-semibold mb-3">
                        IT Systems &amp; Creative Tech
                      </span>
                      <p className="text-white/80 text-sm leading-relaxed mb-0">
                        Berpengalaman dalam manajemen sistem informasi di instansi pemerintah, operasional laboratorium komputer, pengembangan aplikasi Laravel &amp; Next.js, serta produksi konten kreatif berstandar industri.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap justify-center sm:justify-start gap-2 text-xs text-white/70">
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                        BPTD Kemenhub
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                        Ponpes An-Nur
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10">
                        Rizz Studio
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4 cf-mt-70">
              {(portfolioData?.experiences && portfolioData.experiences.length > 0
                ? portfolioData.experiences.slice(0, 3)
                : [
                  {
                    id: "exp-1",
                    role: "Staff Sistem Informasi",
                    company: "BPTD Kelas II Jawa Timur (Kemenhub)",
                    period: "Oktober 2026 - Sekarang",
                    image: "/uploads/exp-speaking.webp",
                    description: [
                      "Bertanggung jawab atas pengelolaan sistem informasi dan digitalisasi data operasional.",
                    ],
                  },
                  {
                    id: "exp-2",
                    role: "Head of Computer Laboratory & Kepala Sistem Informasi",
                    company: "Pondok Pesantren Muhammadiyah Annur Sidoarjo",
                    period: "Juni 2023 - Sekarang",
                    image: "/uploads/exp-annur-handover.webp",
                    description: [
                      "Mengelola operasional laboratorium komputer dan pengembangan sistem informasi resmi lembaga.",
                    ],
                  },
                  {
                    id: "exp-3",
                    role: "Team Branding & Creative Media Specialist",
                    company: "Pondok Pesantren Muhammadiyah Annur Sidoarjo",
                    period: "Juni 2023 - Sekarang",
                    image: "/uploads/exp-system-demo.webp",
                    description: [
                      "Membuat konten kreatif, desain visual media sosial, dan publikasi digital terintegrasi.",
                    ],
                  },
                ]
              ).map((exp, idx) => {
                const defaultPhotos = [
                  "/uploads/exp-speaking.webp",
                  "/uploads/exp-annur-handover.webp",
                  "/uploads/exp-system-demo.webp",
                ];
                const defaultPositions = ["50% 24%", "50% 35%", "50% 50%"];
                const photoSrc = exp.image || defaultPhotos[idx % defaultPhotos.length];
                const photoPosition = photoSrc.includes("exp-speaking")
                  ? "50% 24%"
                  : photoSrc.includes("exp-annur-handover")
                    ? "50% 35%"
                    : defaultPositions[idx % defaultPositions.length];

                return (
                  <div key={exp.id || idx} className="col-12 col-md-4">
                    <article className="h-full rounded-[22px] overflow-hidden bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 transition-all duration-300 flex flex-col group shadow-xl">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c0c0f]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={photoSrc}
                          alt={`${exp.role} - ${exp.company}`}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          style={{ objectPosition: photoPosition }}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(12,12,15,0.08) 45%, rgba(20,20,24,0.75) 100%)",
                          }}
                        />
                        {exp.period && (
                          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/90">
                            {exp.period}
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[#ff6a16] text-xs font-semibold uppercase tracking-wider mb-1.5">
                            {exp.company}
                          </p>
                          <h4 className="text-lg font-bold text-white leading-snug mb-2">
                            {exp.role}
                          </h4>
                          {exp.description?.[0] && (
                            <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-0 line-clamp-2">
                              {exp.description[0]}
                            </p>
                          )}
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/*============================
         =         Testimonial          =   
         =============================*/}
        <section className="mt-200">
          <div className="container">
            <div className="row">
              <div className="col-xl-9 offset-xl-2">
                <SubtitleAnimated text="Endorsements & Vision" />
                <div className="testimonial-content">
                  <TextRotate3D>
                    <h2 className="section-title">
                      “Kombinasi kemampuan IT yang solutif serta eksekusi visual branding yang sangat rapi. <span className="text-theme">Mampu memberikan solusi sistem digital yang andal dan inovatif bagi institusi.”</span>
                    </h2>
                  </TextRotate3D>
                  <div className="testimonial-bottom">
                    <ul className="list-unstyled mb-0 d-flex gap-4">
                      <li>
                        <p className="mb-0 text-white font-semibold">Muhammad Nur Rifqi Baharis</p>
                      </li>
                      <li><p className="mb-0 text-white/60">IT Specialist &amp; Creative Technologist</p></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*============================
         =   Smooth Kinetic Marquee 2   =   
         =============================*/}
        <section className="marquee overflow-hidden" style={{ paddingTop: "60px", paddingBottom: "60px" }}>
          <div className="marquee-container">
            <div className="marquee_animi">
              <h4 className="text-stroke">Our Insights</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our News</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our Skills</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our Trends</h4>
              <i className="metech-star"></i>
              {/* Duplicated for seamless infinite loop */}
              <h4 className="text-stroke">Our Insights</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our News</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our Skills</h4>
              <i className="metech-star"></i>
              <h4 className="text-stroke">Our Trends</h4>
              <i className="metech-star"></i>
            </div>
          </div>
        </section>

        {/*============================
         =            Blog              =   
         =============================*/}
        <section id="blog">
          <div className="container">
            <div>
              <SubtitleAnimated text="Our Latest Insights" />
            </div>
            <div className="row align-items-center cf-gap-lg-20">
              <div className="col-xxxl-6 col-lg-8">
                <TextSlideWords
                  as="h2"
                  className="section-title"
                  text="Update with us and know our latest insights, tech and design"
                  highlightWord="insights, tech"
                />
              </div>
              <div className="col-xxxl-6 col-lg-4 flex-lg-end">
                <Link href="/blog" className="btn-2 color-theme-1 border-color-theme-1 text-decoration-none">
                  Semua Artikel <i className="metech-arrow-right"></i>
                </Link>
              </div>

              <div className="blog-items">
                <div className="row gy-5 gx-4">
                  {BLOG_POSTS.map((post) => (
                    <div key={post.slug} className="col-12 col-md-6">
                      <div className="blog-item cf-mt-26">
                        <div className="row align-items-center cf-gap-xxxl-20">
                          <div className="col-xxxl-6">
                            <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-xl">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={post.coverImage}
                                alt={post.coverAlt}
                                loading="lazy"
                                className="w-100 aspect-[4/5] object-cover transition-transform duration-500 hover:scale-105"
                              />
                            </Link>
                          </div>
                          <div className="col-xxxl-6">
                            <div className="blog-item-content">
                              <ul className="blog-meta list-unstyled d-flex flex-wrap gap-3 text-xs text-white/55 mb-2">
                                <li>{post.category}</li>
                                <li>{post.readingTime}</li>
                              </ul>
                              <h4 className="blog-title">
                                <Link
                                  href={`/blog/${post.slug}`}
                                  className="text-decoration-none"
                                  style={{ fontSize: "clamp(20px, 2vw, 26px)", lineHeight: "1.35" }}
                                >
                                  {post.title}
                                </Link>
                              </h4>
                              <p className="line-clamp-3">
                                {post.excerpt}
                              </p>
                              <Link
                                href={`/blog/${post.slug}`}
                                className="btn-2 color-theme-1 border-color-theme-1 text-decoration-none"
                              >
                                Read More <i className="metech-arrow-right"></i>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/*============================
         =     Footer / Let's Talk    =   
         =============================*/}
        <footer className="mt-200 border-t border-white/10 pt-16 pb-10 bg-[#0a0a0a]" id="contact">
          <div className="container">
            <div className="row justify-content-between align-items-end g-4 pb-10 border-b border-white/10">
              <div className="col-lg-8">
                <div className="mb-2">
                  <SubtitleAnimated text="Initiate Collaboration" />
                </div>
                <h2
                  style={{
                    fontSize: "clamp(38px, 8vw, 76px)",
                    fontWeight: "800",
                    color: "#fff",
                    display: "inline-block",
                    lineHeight: 1.05,
                  }}
                >
                  <TextAiScramble text="Let’s Talk" glow={true} duration={1000} />
                </h2>
                <p className="text-white/70 text-sm sm:text-base mt-3 mb-0 max-w-2xl">
                  Siap berdiskusi untuk pembuatan website, sistem informasi, aplikasi mobile, branding visual, maupun kolaborasi proyek teknologi.
                </p>
              </div>
              <div className="col-lg-4 d-flex flex-wrap gap-3 justify-content-lg-end">
                <a
                  href={whatsappCollabUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-1 text-decoration-none"
                >
                  <i className="fa-brands fa-whatsapp me-2"></i>
                  Chat WhatsApp
                </a>
                <a
                  href="mailto:rizzwork31@gmail.com?cc=lensahati98@gmail.com&subject=Kolaborasi%20Proyek%20RIZZ%20Studio"
                  className="btn-3 text-decoration-none"
                >
                  Kirim Email
                </a>
              </div>
            </div>

            <div className="row g-4 py-12">
              {/* Brand & Direct Contact */}
              <div className="col-lg-4">
                <Link href="/" className="text-decoration-none d-inline-block mb-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logos/logo-rizz-white.png"
                    alt="RIZZ Studio"
                    style={{
                      height: "44px",
                      width: "auto",
                      objectFit: "contain",
                      mixBlendMode: "screen",
                    }}
                  />
                </Link>
                <p className="text-white/65 text-sm leading-relaxed mb-4">
                  IT System Specialist, Full-Stack Developer &amp; Creative Visual Strategist berbasis di Pasuruan dan Sidoarjo, Jawa Timur.
                </p>
                <div className="space-y-2.5 text-sm">
                  <a
                    href="mailto:rizzwork31@gmail.com"
                    className="d-flex align-items-center gap-3 text-white/85 hover:text-[#ff6a16] text-decoration-none transition-colors"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 d-inline-flex align-items-center justify-content-center text-[#ff6a16]">
                      <i className="fa-regular fa-envelope"></i>
                    </span>
                    <span>rizzwork31@gmail.com</span>
                  </a>
                  <a
                    href="mailto:lensahati98@gmail.com"
                    className="d-flex align-items-center gap-3 text-white/85 hover:text-[#ff6a16] text-decoration-none transition-colors"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 d-inline-flex align-items-center justify-content-center text-[#ff6a16]">
                      <i className="fa-regular fa-paper-plane"></i>
                    </span>
                    <span>lensahati98@gmail.com</span>
                  </a>
                  <a
                    href={whatsappCollabUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center gap-3 text-white/85 hover:text-[#ff6a16] text-decoration-none transition-colors"
                  >
                    <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 d-inline-flex align-items-center justify-content-center text-[#ff6a16]">
                      <i className="fa-brands fa-whatsapp"></i>
                    </span>
                    <span>+62 878-3721-4927 (WhatsApp)</span>
                  </a>
                </div>
              </div>

              {/* Social Media & Platforms */}
              <div className="col-lg-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/55 mb-4">
                  Social Media &amp; Platforms
                </h3>
                <div className="d-flex flex-column gap-2.5">
                  <a
                    href="https://www.linkedin.com/in/rifqibaharis/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 d-flex align-items-center justify-content-between text-decoration-none transition-all group"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <i className="fa-brands fa-linkedin text-lg text-[#0A66C2]"></i>
                      <div>
                        <p className="text-sm font-semibold text-white mb-0">LinkedIn</p>
                        <p className="text-xs text-white/55 mb-0">in/rifqibaharis</p>
                      </div>
                    </div>
                    <i className="fa-regular fa-arrow-up-right text-white/50 group-hover:text-[#ff6a16]"></i>
                  </a>

                  <a
                    href="https://www.instagram.com/rizzstd31/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 d-flex align-items-center justify-content-between text-decoration-none transition-all group"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <i className="fa-brands fa-instagram text-lg text-[#E4405F]"></i>
                      <div>
                        <p className="text-sm font-semibold text-white mb-0">Instagram</p>
                        <p className="text-xs text-white/55 mb-0">@rizzstd31</p>
                      </div>
                    </div>
                    <i className="fa-regular fa-arrow-up-right text-white/50 group-hover:text-[#ff6a16]"></i>
                  </a>

                  <a
                    href="https://www.tiktok.com/@qiiaw31?is_from_webapp=1&sender_device=pc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 d-flex align-items-center justify-content-between text-decoration-none transition-all group"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <i className="fa-brands fa-tiktok text-lg text-white"></i>
                      <div>
                        <p className="text-sm font-semibold text-white mb-0">TikTok</p>
                        <p className="text-xs text-white/55 mb-0">@qiiaw31</p>
                      </div>
                    </div>
                    <i className="fa-regular fa-arrow-up-right text-white/50 group-hover:text-[#ff6a16]"></i>
                  </a>

                  <Link
                    href="/blog"
                    className="p-3 rounded-xl bg-[#141418] border border-white/10 hover:border-[#ff6a16]/50 d-flex align-items-center justify-content-between text-decoration-none transition-all group"
                  >
                    <div className="d-flex align-items-center gap-3">
                      <i className="fa-regular fa-newspaper text-lg text-[#ff6a16]"></i>
                      <div>
                        <p className="text-sm font-semibold text-white mb-0">Artikel &amp; Publikasi</p>
                        <p className="text-xs text-white/55 mb-0">rizzportfolio / blog</p>
                      </div>
                    </div>
                    <i className="fa-regular fa-arrow-up-right text-white/50 group-hover:text-[#ff6a16]"></i>
                  </Link>
                </div>
              </div>

              {/* Quick Consultation Form */}
              <div className="col-lg-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white/55 mb-4">
                  Kirim Pesan Langsung
                </h3>
                <form
                  onSubmit={handleContactSubmit}
                  className="p-4 sm:p-5 rounded-2xl bg-[#141418] border border-white/10 space-y-3"
                >
                  <div>
                    <input
                      type="text"
                      placeholder="Nama Anda"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-white/40 focus:border-[#ff6a16] focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Aktif"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-white/40 focus:border-[#ff6a16] focus:outline-none"
                    />
                  </div>
                  <div>
                    <textarea
                      rows={3}
                      placeholder="Ceritakan kebutuhan website, aplikasi, atau kolaborasi Anda..."
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-white placeholder:text-white/40 focus:border-[#ff6a16] focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={contactStatus.type === "sending"}
                    className="btn-1 w-100 justify-content-center"
                  >
                    {contactStatus.type === "sending" ? "Mengirim..." : "Kirim Pesan"}
                    <i className="fa-regular fa-paper-plane ms-2"></i>
                  </button>
                  {contactStatus.type !== "idle" && contactStatus.text && (
                    <p
                      className={`text-xs mb-0 ${
                        contactStatus.type === "success" ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {contactStatus.text}
                    </p>
                  )}
                </form>
              </div>
            </div>

            <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 pt-4 border-t border-white/10">
              <ul className="footer-menu list-unstyled d-flex flex-wrap justify-content-center gap-4 mb-0 p-0 border-0">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <Link href="/blog">Blog</Link>
                </li>
                <li>
                  <a href="/sitemap.xml">Sitemap</a>
                </li>
              </ul>

              <p className="copyright mb-0 text-white/55 text-xs">
                © {new Date().getFullYear()} Muhammad Nur Rifqi Baharis (RIZZ). All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
