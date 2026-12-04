"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { ProjectItem } from "@/types/portfolio";

export interface ProjectSlider3DProps {
  projects?: ProjectItem[];
}

const FALLBACK_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    title: "BPTD Kelas II Jawa Timur IT System Portal",
    category: "IT System & Web",
    client: "BPTD Kelas II Jatim (Kemenhub)",
    year: "2026",
    description:
      "Pengembangan dan optimasi sistem informasi internal untuk memonitor operasional transportasi darat dan kelancaran layanan digital publik di Jawa Timur.",
    image: "/img/project/1.png",
    demoUrl: "https://bptdjatim.kemenhub.go.id",
    featured: true,
    tags: ["IT Infrastructure", "System Admin", "Web Portal", "PHP/Laravel"],
  },
  {
    id: "proj-2",
    title: "Annur Islamic Boarding School Digital Ecosystem",
    category: "Full Stack Web & IT",
    client: "Pondok Pesantren Muhammadiyah Annur",
    year: "2024 - 2026",
    description:
      "Website portal informasi terpadu, sistem manajemen lab komputer, dan arsitektur publikasi digital untuk memfasilitasi santri dan wali murid secara real-time.",
    image: "/img/project/2.png",
    demoUrl: "https://ponpesannur.sch.id",
    featured: true,
    tags: ["Next.js", "Web Development", "Lab Management", "Maintenance"],
  },
  {
    id: "proj-3",
    title: "Portofolio PPG 2026",
    category: "Web & Education",
    client: "Ayu Wulansari, S.Pd (PPG 2026)",
    year: "2026",
    description:
      "Pembuatan website e-portofolio pembelajaran PPG Prajabatan (Calon Guru 2026), dibantu penuh mulai dari perancangan desain UI/UX, penyusunan struktur artefak pembelajaran, hingga optimasi teknis SEO & SSL 100% sampai program PPG selesai.",
    image: "/uploads/portofolio-ppg-2026.webp",
    demoUrl: "https://www.portofolioayuwulansari.site/",
    featured: true,
    tags: ["SEO 100%", "SSL 100%", "Portofolio PPG", "Next.js"],
  },
  {
    id: "proj-4",
    title: "Company Profile Pondok Pesantren Muhammadiyah An Nur Sidoarjo",
    category: "Web & Video",
    client: "Pondok Pesantren Muhammadiyah An Nur Sidoarjo",
    year: "2026",
    description:
      "Website Company Profile resmi Pondok Pesantren Muhammadiyah An Nur Sidoarjo yang saya bangun menggunakan framework Laravel PHP, dilengkapi embed video profil di tampilan awal serta informasi program dan PPDB.",
    image: "/uploads/ppmannur-video-poster.webp",
    embedUrl:
      "https://www.youtube.com/embed/xwi8i9dxCtg?autoplay=1&mute=1&loop=1&playlist=xwi8i9dxCtg&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&disablekb=1&iv_load_policy=3&cc_load_policy=0&cc_lang_pref=none",
    demoUrl: "https://ppmannursidoarjo.com/",
    featured: true,
    tags: ["Laravel", "PHP", "Company Profile", "Video Embed"],
  },
  {
    id: "proj-6",
    title: "BPTD Internal - SIM Persediaan ATK & Operasional",
    category: "IT System & Web",
    client: "BPTD Kelas II Jawa Timur (Kemenhub)",
    year: "2026",
    description:
      "Aplikasi internal terintegrasi BPTD Kelas II Jawa Timur (Kementerian Perhubungan) untuk pengelolaan rantai pasok dan persediaan ATK yang dibangun dengan Laravel 12, PHP 8.2+, Tailwind CSS v4, dan MySQL 8.0. Mendukung siklus Purchase Order (PO) & cetak BAPHP otomatis A4, Multi-Unit Smart Conversion Engine (Box/Rim ke Pcs/Lembar real-time), distribusi berbasis Surat Bukti Pengeluaran Barang (SBPB), stock opname & kartu stok, ekspor Excel siap cetak A4, RBAC modular, serta audit trail komprehensif dengan cakupan 80 automated tests.",
    image: "/uploads/bptd-internal-poster.webp",
    videoUrl: "/uploads/bptd-internal-reel.mp4",
    demoUrl: "#",
    featured: true,
    tags: ["Laravel 12", "PHP 8.2+", "Tailwind CSS v4", "MySQL", "RBAC & Audit"],
  },
  {
    id: "proj-7",
    title: "Cempaka Smart Billing",
    category: "Full Stack Web & IT",
    client: "Collaboration With Amor Gaming Space",
    year: "2026",
    description:
      "Sistem billing dan manajemen operasional rental PlayStation terintegrasi untuk 6 station di Amor Gaming Space. Dibangun dengan arsitektur multi-platform: Laravel & MySQL sebagai single source of truth perhitungan tarif dan transaksi idempotent, Laravel Reverb (WebSocket realtime), aplikasi tablet operator menggunakan Flutter, agen Kotlin pada Android TV untuk sinkronisasi timer server-time offset dan station swap atomic, serta Customer Portal dan Admin Web.",
    image: "/uploads/cempaka-smartbilling-poster.webp",
    videoUrl: "/uploads/cempaka-smartbilling-reel.mp4",
    demoUrl: "#",
    featured: true,
    tags: ["Laravel", "Flutter", "Kotlin Android TV", "Laravel Reverb", "MySQL"],
  },
  {
    id: "proj-8",
    title: "Kalibrasi App With BPTD Kelas II Jawa Timur",
    category: "IT System & Web",
    client: "BPTD Kelas II Jawa Timur (Kemenhub)",
    year: "2026",
    description:
      "Sistem Penjadwalan & Ticketing Kalibrasi untuk membantu BPTD Kelas II Jawa Timur memantau proses kalibrasi alat uji kendaraan bermotor di 43 UPUBKB se-Jawa Timur. Dilengkapi pengingat otomatis pengiriman surat SRIKANDI (H-60) dan notifikasi WhatsApp persiapan jadwal (H-7 & H-3), kalender terintegrasi, pencatatan hasil uji alat kendaraan, tanda tangan digital, serta pembuatan laporan PDF resmi secara otomatis.",
    image: "/uploads/kalibrasi-app-poster.webp",
    videoUrl: "/uploads/kalibrasi-app-reel.mp4",
    demoUrl: "#",
    featured: true,
    tags: [
      "Sistem Kalibrasi",
      "43 UPUBKB Jatim",
      "Reminder SRIKANDI",
      "WhatsApp Notif",
      "Laporan PDF",
    ],
  },
];

export const ProjectSlider3D: React.FC<ProjectSlider3DProps> = ({ projects }) => {
  const items = useMemo(
    () => (projects && projects.length > 0 ? projects : FALLBACK_PROJECTS),
    [projects]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((p) => p.category).filter(Boolean)));
    return unique;
  }, [items]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const total = items.length;
  const safeIndex = total > 0 ? ((currentIndex % total) + total) % total : 0;
  const activeProject = items[safeIndex];
  const activeCategory = activeProject?.category || "";

  // Detect user reduced-motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = useCallback(
    (nextIndex: number, announceMove = true) => {
      if (total === 0) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setCurrentIndex(wrapped);
      setTilt({ rx: 0, ry: 0 });
      if (announceMove) {
        const proj = items[wrapped];
        setAnnouncement(`Slide ${wrapped + 1} dari ${total}: ${proj.title}`);
      }
    },
    [items, total]
  );

  const move = useCallback(
    (delta: number) => {
      goTo(safeIndex + delta, true);
    },
    [goTo, safeIndex]
  );

  const handleCategoryClick = (category: string) => {
    const firstMatch = items.findIndex((p) => p.category === category);
    if (firstMatch !== -1) {
      goTo(firstMatch, true);
    }
  };

  // Auto-advance desktop/default slider (paused on hover, focus, lightbox, or reduced motion)
  useEffect(() => {
    if (total <= 1 || isPaused || lightboxIndex !== null || reducedMotion) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [total, isPaused, lightboxIndex, reducedMotion]);

  // Lightbox keyboard handling & scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + total) % total
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % total));
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxIndex, total]);

  const handleActiveMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
    });
  };

  const handleActiveMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const dx = e.clientX - swipeStartRef.current.x;
    const dy = e.clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      move(dx < 0 ? 1 : -1);
    }
  };

  const getRelativeOffset = (index: number): number => {
    if (total <= 1) return 0;
    let diff = index - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const lightboxProject =
    lightboxIndex !== null ? items[lightboxIndex % total] : null;

  return (
    <div
      className="project-slider-3d"
      role="region"
      aria-roledescription="carousel"
      aria-label="Galeri Proyek 3D"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      {/* Category Filter Tabs (inspired by portfolio_dev, styled to match portofolio-rizz) */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Kategori proyek"
        >
          {categories.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryClick(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all min-h-[44px] border ${
                  isActive
                    ? "bg-[#ff6a16] text-[#111114] border-[#ff6a16] shadow-lg shadow-[#ff6a16]/25 font-bold"
                    : "bg-white/[0.04] text-white/80 border-white/10 hover:bg-white/[0.1] hover:text-white"
                }`}
                style={{ touchAction: "manipulation" }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-xs text-white/65">
          <span className="font-semibold text-white">
            {String(safeIndex + 1).padStart(2, "0")}
          </span>
          <span>/</span>
          <span>{String(total).padStart(2, "0")}</span>
        </div>
      </div>

      {/* Frameless 3D Perspective Stage blending directly into dark background */}
      <div
        className="relative w-full"
        style={{ overscrollBehaviorX: "contain" }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <div
          className="relative w-full h-[230px] sm:h-[320px] md:h-[360px] lg:h-[470px]"
          style={{ perspective: "1500px" }}
        >
          {/* Subtle edge-fade masks scoped strictly to the 3D image stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 left-0 w-16 lg:w-28"
            style={{
              zIndex: 18,
              background:
                "linear-gradient(90deg, #0a0a0a 0%, rgba(10, 10, 10, 0) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-y-0 right-0 w-16 lg:w-28"
            style={{
              zIndex: 18,
              background:
                "linear-gradient(270deg, #0a0a0a 0%, rgba(10, 10, 10, 0) 100%)",
            }}
          />

          {/* Previous / Next Controls */}
          {total > 1 && (
            <div
              className="pointer-events-none absolute inset-x-0 sm:inset-x-4 top-1/2 -translate-y-1/2 flex items-center justify-between"
              style={{ zIndex: 25 }}
            >
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Proyek sebelumnya"
                className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/55 hover:bg-[#ff6a16] hover:text-[#111114] border border-white/15 hover:border-[#ff6a16] text-white flex items-center justify-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shadow-xl"
                style={{
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  touchAction: "manipulation",
                }}
              >
                <i className="fa-regular fa-chevron-left text-base"></i>
              </button>

              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Proyek berikutnya"
                className="pointer-events-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/55 hover:bg-[#ff6a16] hover:text-[#111114] border border-white/15 hover:border-[#ff6a16] text-white flex items-center justify-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shadow-xl"
                style={{
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  touchAction: "manipulation",
                }}
              >
                <i className="fa-regular fa-chevron-right text-base"></i>
              </button>
            </div>
          )}

          {/* Pure Floating 3D Image Slides (no wrapping box) */}
          {items.map((proj, index) => {
            const offset = getRelativeOffset(index);
            const isCenter = offset === 0;
            const isPrev = offset === -1;
            const isNext = offset === 1;
            const isVisible = isCenter || isPrev || isNext;

            let transformValue =
              "translate3d(-50%, -50%, -260px) scale(0.66) rotateY(0deg)";
            let opacity = 0;
            let zIndex = 1;
            let filter = "blur(2px)";

            if (isCenter) {
              transformValue = `translate3d(-50%, -50%, 0px) scale(1) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;
              opacity = 1;
              zIndex = 15;
              filter = "blur(0px)";
            } else if (isPrev) {
              transformValue =
                "translate3d(-115%, -50%, -150px) scale(0.76) rotateY(24deg)";
              opacity = 0.36;
              zIndex = 6;
              filter = "blur(1.5px)";
            } else if (isNext) {
              transformValue =
                "translate3d(15%, -50%, -150px) scale(0.76) rotateY(-24deg)";
              opacity = 0.36;
              zIndex = 6;
              filter = "blur(1.5px)";
            }

            return (
              <div
                key={proj.id || index}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} dari ${total}: ${proj.title}`}
                aria-hidden={!isVisible}
                onMouseMove={isCenter ? handleActiveMouseMove : undefined}
                onMouseLeave={isCenter ? handleActiveMouseLeave : undefined}
                onClick={() => {
                  if (isCenter) {
                    setLightboxIndex(index);
                  } else if (isPrev) {
                    move(-1);
                  } else if (isNext) {
                    move(1);
                  }
                }}
                className="absolute top-1/2 left-1/2 w-[90%] sm:w-[74%] md:w-[66%] lg:w-[60%] max-w-[720px]"
                style={{
                  transform: transformValue,
                  opacity,
                  zIndex,
                  filter,
                  pointerEvents: isVisible ? "auto" : "none",
                  cursor: isVisible ? "pointer" : "default",
                  transformStyle: "preserve-3d",
                  transition: reducedMotion
                    ? "opacity 200ms ease"
                    : "transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 600ms ease, filter 600ms ease",
                }}
              >
                <div
                  className="relative w-full aspect-[16/10] rounded-[22px] overflow-hidden"
                  style={{
                    boxShadow: isCenter
                      ? "0 30px 80px rgba(0, 0, 0, 0.85)"
                      : "0 18px 45px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={proj.image || "/img/project/1.png"}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/img/project/1.png";
                    }}
                  />

                  {proj.videoUrl && isCenter && (
                    <video
                      src={proj.videoUrl}
                      poster={proj.image || undefined}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                  )}

                  {proj.embedUrl && isCenter && (
                    <iframe
                      src={proj.embedUrl}
                      title={proj.title}
                      loading="lazy"
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                      tabIndex={-1}
                      className="absolute inset-0 w-full h-full border-0 pointer-events-none"
                    />
                  )}

                  {/* Soft vignette melting image edge into dark background */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(10,10,10,0) 60%, rgba(10,10,10,0.68) 100%)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Open Frameless Project Caption & Controls Below Stage */}
        {activeProject && (
          <div className="relative z-10 mt-6 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm mb-2">
                <span className="font-bold uppercase tracking-wider text-[#ff6a16]">
                  {activeProject.category}
                </span>
                {activeProject.client && (
                  <span className="text-white/70">
                    • {activeProject.client}
                  </span>
                )}
                {activeProject.year && (
                  <span className="text-white/55">({activeProject.year})</span>
                )}
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug break-words mb-0">
                {activeProject.title}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => setLightboxIndex(safeIndex)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold transition-colors min-h-[44px]"
                style={{ touchAction: "manipulation" }}
              >
                Lihat Detail
              </button>

              {((activeProject.demoUrl && activeProject.demoUrl !== "#") ||
                (activeProject.githubUrl && activeProject.githubUrl !== "#")) && (
                <a
                  href={
                    activeProject.demoUrl && activeProject.demoUrl !== "#"
                      ? activeProject.demoUrl
                      : activeProject.githubUrl
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-1 no-underline"
                >
                  Kunjungi Proyek{" "}
                  <i className="fa-regular fa-arrow-up-right ms-1"></i>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Minimal Marker Dots */}
        <div className="relative z-10 mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <nav
            className="flex items-center gap-1.5 flex-wrap"
            aria-label="Pilih slide proyek"
          >
            {items.map((proj, idx) => {
              const isCurrent = idx === safeIndex;
              return (
                <button
                  key={proj.id || idx}
                  type="button"
                  onClick={() => goTo(idx, true)}
                  aria-label={`Lihat proyek ${idx + 1}: ${proj.title}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="p-2 bg-transparent border-0 inline-flex items-center justify-center min-w-[28px] min-h-[28px]"
                  style={{ cursor: "pointer", touchAction: "manipulation" }}
                >
                  <span
                    className="block rounded-full transition-all"
                    style={{
                      width: isCurrent ? "28px" : "8px",
                      height: "8px",
                      backgroundColor: isCurrent
                        ? "#ff6a16"
                        : "rgba(255,255,255,0.35)",
                    }}
                  />
                </button>
              );
            })}
          </nav>

          <p className="mb-0 text-xs text-white/65">
            Klik gambar atau geser untuk menjelajahi proyek
          </p>
        </div>
      </div>

      {/* Polite screen reader status region */}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      {/* Lightbox Modal (from portfolio_dev, upgraded for full project details) */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Detail proyek ${lightboxProject.title}`}
          className="fixed inset-0 flex items-center justify-center p-4 sm:p-6"
          style={{
            zIndex: 99999,
            backgroundColor: "rgba(5, 5, 7, 0.92)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full rounded-[24px] border border-white/15 bg-[#121216] overflow-hidden shadow-2xl"
            style={{ maxWidth: "920px", maxHeight: "90vh", overflowY: "auto" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup preview proyek"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-black/75 hover:bg-[#ff6a16] hover:text-[#111114] text-white border border-white/20 flex items-center justify-center transition-colors"
              style={{ zIndex: 10, cursor: "pointer" }}
            >
              ✕
            </button>

            <div className="bg-black/60 flex items-center justify-center p-4 sm:p-6">
              {lightboxProject.videoUrl ? (
                <video
                  src={lightboxProject.videoUrl}
                  poster={lightboxProject.image || undefined}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-w-full rounded-xl bg-black"
                  style={{ maxHeight: "54vh", objectFit: "contain" }}
                />
              ) : lightboxProject.embedUrl ? (
                <div className="relative w-full aspect-video max-h-[54vh] rounded-xl overflow-hidden bg-black">
                  <iframe
                    src={lightboxProject.embedUrl.replace("controls=0", "controls=1")}
                    title={lightboxProject.title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  />
                </div>
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={lightboxProject.image || "/img/project/1.png"}
                  alt={lightboxProject.title}
                  className="max-w-full rounded-xl"
                  style={{ maxHeight: "54vh", objectFit: "contain" }}
                />
              )}
            </div>

            <div className="p-5 sm:p-7 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2 mb-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#ff6a16] text-[#111114] font-bold">
                  {lightboxProject.category}
                </span>
                {lightboxProject.client && (
                  <span className="text-white/75">
                    {lightboxProject.client}
                  </span>
                )}
                {lightboxProject.year && (
                  <span className="text-white/60">• {lightboxProject.year}</span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {lightboxProject.title}
              </h3>

              {lightboxProject.description && (
                <p className="text-white/75 mb-4" style={{ lineHeight: 1.7 }}>
                  {lightboxProject.description}
                </p>
              )}

              {lightboxProject.tags && lightboxProject.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {lightboxProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((idx) =>
                        idx === null ? null : (idx - 1 + total) % total
                      )
                    }
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-xs text-white min-h-[44px]"
                  >
                    ← Sebelumnya
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((idx) =>
                        idx === null ? null : (idx + 1) % total
                      )
                    }
                    className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-xs text-white min-h-[44px]"
                  >
                    Berikutnya →
                  </button>
                </div>

                {((lightboxProject.demoUrl && lightboxProject.demoUrl !== "#") ||
                  (lightboxProject.githubUrl &&
                    lightboxProject.githubUrl !== "#")) && (
                  <a
                    href={
                      lightboxProject.demoUrl && lightboxProject.demoUrl !== "#"
                        ? lightboxProject.demoUrl
                        : lightboxProject.githubUrl
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-1 no-underline"
                  >
                    Buka Proyek{" "}
                    <i className="fa-regular fa-arrow-up-right ms-1"></i>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectSlider3D;
