"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type {
  ContributionDay,
  GithubProfilePayload,
} from "@/app/api/social/github/route";

export interface PlatformStatItem {
  label: string;
  value?: number;
  suffix?: string;
  textValue?: string;
}

export interface SocialPlatformItem {
  id: "instagram" | "tiktok" | "github" | "linkedin";
  code: string;
  platform: string;
  handle: string;
  subText: string;
  mainTitle: string;
  description: string;
  url?: string;
  embedUrl?: string;
  embedLabel?: string;
  accentHex: string;
  glowRgba: string;
  stats: PlatformStatItem[];
  note?: string;
}

interface SocialMediaEcosystemProps {
  instagramUrl?: string;
  tiktokUrl?: string;
  linkedinUrl?: string;
}

const CONTRIBUTION_LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "#1a1c22",
  1: "#5c2408",
  2: "#9a3b0c",
  3: "#d95212",
  4: "#ff6a16",
};

function PlatformSymbol({
  id,
  accentHex,
}: {
  id: SocialPlatformItem["id"];
  accentHex: string;
}) {
  const glowStyle = {
    filter: `drop-shadow(0 0 18px ${accentHex}) drop-shadow(0 0 38px ${accentHex})`,
  };

  switch (id) {
    case "instagram":
      return (
        <svg
          width="74"
          height="74"
          viewBox="0 0 64 64"
          fill="none"
          style={glowStyle}
          aria-hidden="true"
        >
          <rect
            x="11"
            y="11"
            width="42"
            height="42"
            rx="12"
            stroke="#ffffff"
            strokeWidth="3.5"
          />
          <circle cx="32" cy="32" r="10.5" stroke="#ffffff" strokeWidth="3.5" />
          <circle cx="44.5" cy="19.5" r="2.8" fill="#ffffff" />
        </svg>
      );
    case "tiktok":
      return (
        <svg
          width="74"
          height="74"
          viewBox="0 0 64 64"
          fill="none"
          style={glowStyle}
          aria-hidden="true"
        >
          <path
            d="M37 12V38.5C37 44.3 32.3 49 26.5 49C20.7 49 16 44.3 16 38.5C16 32.7 20.7 28 26.5 28C27.8 28 29 28.2 30.1 28.7V35.2C29.1 34.6 27.9 34.2 26.5 34.2C24.1 34.2 22.2 36.1 22.2 38.5C22.2 40.9 24.1 42.8 26.5 42.8C28.9 42.8 30.8 40.9 30.8 38.5V12H37C37.5 17.8 42.1 22.4 48 22.9V29.1C43.6 28.8 39.7 27 37 24.1"
            stroke="#ffffff"
            strokeWidth="3.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          width="74"
          height="74"
          viewBox="0 0 64 64"
          fill="none"
          style={glowStyle}
          aria-hidden="true"
        >
          <rect
            x="11"
            y="11"
            width="42"
            height="42"
            rx="10"
            stroke="#ffffff"
            strokeWidth="3.5"
          />
          <path
            d="M22 28V43M22 21V21.5M30 43V28M30 33C30 29.8 32.4 28 35.8 28C39.2 28 41.5 30 41.5 34.2V43"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "github":
      return (
        <svg
          width="74"
          height="74"
          viewBox="0 0 64 64"
          fill="none"
          style={glowStyle}
          aria-hidden="true"
        >
          <path
            d="M24 22L13 32L24 42M40 22L51 32L40 42M35 17L29 47"
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

function TechBarcode() {
  const widths = [3, 1, 2, 1, 4, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2, 1, 3, 1, 2];
  return (
    <div className="flex items-end gap-[2px] h-3.5 opacity-80" aria-hidden="true">
      {widths.map((w, i) => (
        <span
          key={i}
          className="block h-full bg-[#18191d] rounded-[0.5px]"
          style={{ width: `${w * 2}px`, opacity: i % 3 === 0 ? 0.95 : 0.72 }}
        />
      ))}
    </div>
  );
}

const MotionAnimatedStat: React.FC<{
  stat: PlatformStatItem;
  accentHex: string;
}> = ({ stat, accentHex }) => {
  const prefersReducedMotion = useReducedMotion();
  const target = stat.value ?? 0;
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (stat.value === undefined) return;
    if (prefersReducedMotion) {
      setDisplay(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [stat.value, prefersReducedMotion]);

  const renderedValue =
    stat.textValue !== undefined
      ? stat.textValue
      : new Intl.NumberFormat("id-ID").format(display);

  return (
    <div className="py-1 sm:py-0 min-w-0">
      <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white tabular-nums truncate">
        <span>{renderedValue}</span>
        {stat.suffix && <span style={{ color: accentHex }}>{stat.suffix}</span>}
      </div>
      <div className="text-[11px] uppercase tracking-wider text-white/55 mt-1 font-medium truncate">
        {stat.label}
      </div>
    </div>
  );
};

interface PocketCard3DProps {
  item: SocialPlatformItem;
  isActive: boolean;
}

const PocketCard3D: React.FC<PocketCard3DProps> = ({ item, isActive }) => {
  const prefersReducedMotion = useReducedMotion();
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(normY, [-0.5, 0.5], [10, -10]),
    { stiffness: 220, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(normX, [-0.5, 0.5], [-12, 12]),
    { stiffness: 220, damping: 24 }
  );

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isActive || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    normX.set((e.clientX - rect.left) / rect.width - 0.5);
    normY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        isActive && !prefersReducedMotion
          ? { rotateX, rotateY, transformStyle: "preserve-3d" }
          : { transformStyle: "preserve-3d" }
      }
      className="relative w-[240px] sm:w-[270px] h-[270px] sm:h-[296px] select-none"
    >
      {/* Back Translucent Glowing Card Plate */}
      <div
        className="absolute inset-x-3 top-4 bottom-2 rounded-[22px] border border-white/20 overflow-hidden"
        style={{
          background: `linear-gradient(155deg, ${item.glowRgba} 0%, rgba(28, 28, 32, 0.85) 68%, rgba(16, 16, 20, 0.96) 100%)`,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          boxShadow: isActive
            ? `0 24px 60px rgba(0,0,0,0.72), 0 0 42px ${item.glowRgba}`
            : "0 14px 30px rgba(0,0,0,0.45)",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 28%, ${item.glowRgba}, transparent 68%)`,
          }}
        />
      </div>

      {/* Glowing Floating Platform Symbol rising above the sleeve */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center"
        style={{
          transform: prefersReducedMotion
            ? "translateX(-50%)"
            : "translateX(-50%) translateZ(28px)",
        }}
      >
        <PlatformSymbol id={item.id} accentHex={item.accentHex} />
      </div>

      {/* Glowing Accent Halo Ring overlapping the sleeve cutout */}
      <div
        aria-hidden="true"
        className="absolute right-8 top-[118px] sm:top-[126px] w-11 h-11 rounded-full z-30 pointer-events-none"
        style={{
          border: `3px solid #ffffff`,
          boxShadow: `0 0 18px ${item.accentHex}, 0 0 34px ${item.accentHex}`,
          transform: prefersReducedMotion ? undefined : "translateZ(32px)",
        }}
      />

      {/* Front Notched Frosted Silver-White Tech Sleeve */}
      <div
        className="absolute inset-x-0 bottom-0 h-[150px] sm:h-[164px] z-20"
        style={{
          transform: prefersReducedMotion ? undefined : "translateZ(18px)",
          filter: "drop-shadow(0 16px 28px rgba(0,0,0,0.55))",
        }}
      >
        <svg
          viewBox="0 0 280 170"
          preserveAspectRatio="none"
          className="w-full h-full block"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`sleeve-${item.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3f4f6" />
              <stop offset="55%" stopColor="#dcdfe5" />
              <stop offset="100%" stopColor="#b5bac4" />
            </linearGradient>
          </defs>
          <path
            d="M0 10 C0 4.5 4.5 0 10 0 H148 C153 0 156 2.5 159 6 L166 15 C168 18 172 20 176 20 H270 C275.5 20 280 24.5 280 30 V106 C280 110 278 113 275 116 L269 122 C267 124 266 127 266 131 V156 C266 163.7 259.7 170 252 170 H14 C6.3 170 0 163.7 0 156 V10 Z"
            fill={`url(#sleeve-${item.id})`}
          />
        </svg>

        <div className="absolute inset-0 px-5 pt-5 pb-4 flex flex-col justify-between">
          <div>
            <span className="block text-[9px] font-semibold tracking-widest text-[#18191d]/55 mb-1">
              {item.code}
            </span>
            <h4 className="text-xl sm:text-2xl font-extrabold text-[#111114] tracking-tight leading-none mb-1.5">
              {item.platform}
            </h4>
            <p className="text-[11px] font-medium text-[#18191d]/75 leading-snug mb-0 truncate pr-4">
              {item.handle}
            </p>
          </div>

          <div className="pt-1">
            <TechBarcode />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const GithubActivityPanel: React.FC<{
  data: GithubProfilePayload | null;
}> = ({ data }) => {
  const days = data?.days || [];
  const totalLabel =
    data?.contributionsLabel || "404 contributions in the last year";

  // Group parsed contribution days into 7-day week columns
  const weeks = useMemo(() => {
    if (!days.length) return [];
    const cols: ContributionDay[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7));
    }
    return cols;
  }, [days]);

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-black/35 border border-white/10 mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold text-white">
          {totalLabel}
        </span>
        <div className="flex items-center gap-1 text-[10px] text-white/55">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              className="w-2.5 h-2.5 rounded-[2px] inline-block"
              style={{ backgroundColor: CONTRIBUTION_LEVEL_COLORS[lvl] }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Scroll-safe 52-week contribution matrix */}
      {weeks.length > 0 ? (
        <div
          className="overflow-x-auto pb-1"
          style={{ scrollbarWidth: "thin" }}
        >
          <div className="inline-flex gap-[3px] min-w-max">
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.date} • Level ${day.level}`}
                    className="w-[9px] h-[9px] sm:w-[10px] sm:h-[10px] rounded-[2px] block"
                    style={{
                      backgroundColor: CONTRIBUTION_LEVEL_COLORS[day.level],
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="text-xs text-white/60 mb-0">
          Grafik aktivitas kontribusi tahunan sedang dimuat...
        </p>
      )}
    </div>
  );
};

export const SocialMediaEcosystem: React.FC<SocialMediaEcosystemProps> = ({
  instagramUrl = "https://www.instagram.com/rizzstd31/",
  tiktokUrl = "https://www.tiktok.com/@qiiaw31?is_from_webapp=1&sender_device=pc",
  linkedinUrl = "https://www.linkedin.com/in/rifqibaharis/",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [githubData, setGithubData] = useState<GithubProfilePayload | null>(
    null
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [embedModalPlatform, setEmbedModalPlatform] =
    useState<SocialPlatformItem | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const swipeYRef = useRef<number | null>(null);

  // Fetch live GitHub profile + 404 contributions heatmap from /api/social/github
  useEffect(() => {
    let active = true;
    fetch("/api/social/github")
      .then((res) => (res.ok ? res.json() : null))
      .then((d: GithubProfilePayload | null) => {
        if (active && d) setGithubData(d);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Close embed modal on Escape
  useEffect(() => {
    if (!embedModalPlatform) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setEmbedModalPlatform(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [embedModalPlatform]);

  const platforms = useMemo<SocialPlatformItem[]>(
    () => [
      {
        id: "instagram",
        code: "01 // IG",
        platform: "Instagram",
        handle: "@rizzstd31",
        subText: "Rizz Studio Developer • Publikasi Visual & Reels",
        mainTitle: "Publikasi Desain, UI/UX & Motion Reels",
        description:
          "Akun resmi Rizz Studio Developer (@rizzstd31) untuk menampilkan eksplorasi branding, desain antarmuka web/mobile, serta cuplikan motion graphics.",
        url: instagramUrl,
        embedUrl: "https://www.instagram.com/rizzstd31/embed",
        embedLabel: "Lihat Feed Embed IG",
        accentHex: "#ff6a16",
        glowRgba: "rgba(255, 106, 22, 0.42)",
        stats: [
          { label: "Followers", value: 13 },
          { label: "Posts", value: 12 },
          { label: "Following", value: 2 },
        ],
      },
      {
        id: "tiktok",
        code: "02 // TT",
        platform: "TikTok",
        handle: "@qiiaw31",
        subText: "Short-Form Video & Showcase Kreatif",
        mainTitle: "Konten Video Pendek & Proses Kreatif",
        description:
          "Publikasi konten video pendek di TikTok (@qiiaw31) seputar showcase karya digital, animasi, dan pembaruan proyek kreatif terbaru.",
        url: tiktokUrl,
        embedUrl: "https://www.tiktok.com/embed/@qiiaw31",
        embedLabel: "Lihat Embed TikTok",
        accentHex: "#fb923c",
        glowRgba: "rgba(251, 146, 60, 0.4)",
        stats: [
          { label: "Akun", textValue: "@qiiaw31" },
          { label: "Format", textValue: "Short Video" },
          { label: "Embed", textValue: "Aktif" },
        ],
        note: "Klik 'Lihat Embed TikTok' untuk melihat profil TikTok langsung atau kunjungi akunnya.",
      },
      {
        id: "github",
        code: "03 // GH",
        platform: "GitHub",
        handle: `@${githubData?.maskedHandle || "r*******1"}`,
        subText: "Akun Disensor • Aktivitas Kontribusi Kode",
        mainTitle: `${githubData?.totalContributions ?? 404} Contributions in the Last Year`,
        description:
          "Ringkasan aktivitas commit, pengembangan sistem full-stack, dan kontribusi kode selama satu tahun terakhir (tautan akun dan nama pengguna disembunyikan demi privasi).",
        accentHex: "#ff6a16",
        glowRgba: "rgba(255, 106, 22, 0.38)",
        stats: [
          {
            label: "Contributions (1Y)",
            value: githubData?.totalContributions ?? 404,
          },
          { label: "Public Repos", value: githubData?.publicRepos ?? 17 },
          { label: "Status", textValue: "Aktif" },
        ],
        note: "Nama akun GitHub disensor dan hanya menampilkan rekam aktivitas kontribusi.",
      },
      {
        id: "linkedin",
        code: "04 // IN",
        platform: "LinkedIn",
        handle: "in/rifqibaharis",
        subText: "Muhammad Nur Rifqi Baharis • Profil Profesional",
        mainTitle: "Jejaring Karier IT & Rekam Jejak Sistem",
        description:
          "Profil profesional LinkedIn (rifqibaharis) yang merangkum pengalaman sebagai Staff Sistem Informasi di BPTD Kelas II Jatim, Head of IT Lab, serta S1 Informatika UMSIDA.",
        url: linkedinUrl,
        accentHex: "#e5e7eb",
        glowRgba: "rgba(229, 231, 235, 0.3)",
        stats: [
          { label: "Handle", textValue: "rifqibaharis" },
          { label: "Bidang", textValue: "IT & Web" },
          { label: "Status", textValue: "Terverifikasi" },
        ],
        note: "LinkedIn membatasi akses statistik otomatis tanpa login; klik tombol untuk melihat profil lengkap.",
      },
    ],
    [githubData, instagramUrl, linkedinUrl, tiktokUrl]
  );

  const total = platforms.length;
  const safeIndex = ((activeIndex % total) + total) % total;
  const activePlatform = platforms[safeIndex];

  const move = useCallback(
    (delta: number) => {
      const next = (safeIndex + delta + total) % total;
      setActiveIndex(next);
      setAnnouncement(
        `Platform ${next + 1} dari ${total}: ${platforms[next].platform}`
      );
    },
    [platforms, safeIndex, total]
  );

  useEffect(() => {
    if (
      isPaused ||
      embedModalPlatform !== null ||
      prefersReducedMotion ||
      total <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [embedModalPlatform, isPaused, prefersReducedMotion, total]);

  const getRelativeOffset = (index: number) => {
    let diff = index - safeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      className="pt-130 pb-130 dark-5-bg overflow-hidden"
      id="social-media"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="container">
        <div
          className="row align-items-center cf-gap-lg-30"
          role="region"
          aria-roledescription="carousel"
          aria-label="Ekosistem Media Sosial dan Publikasi"
        >
          {/* LEFT COLUMN: Vertical Up-Down 3D Slide Card */}
          <div className="col-lg-5 mb-5 mb-lg-0">
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              {/* Vertical Navigation Controls & Dots */}
              <div className="flex flex-col items-center gap-3 z-30">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Platform sebelumnya (geser ke atas)"
                  className="w-11 h-11 rounded-full bg-white/[0.06] hover:bg-[#ff6a16] hover:text-[#111114] text-white border border-white/15 flex items-center justify-center transition-colors"
                  style={{ touchAction: "manipulation" }}
                >
                  <i className="fa-regular fa-chevron-up text-xs"></i>
                </button>

                <div className="flex flex-col items-center gap-1.5 py-1">
                  {platforms.map((p, idx) => {
                    const current = idx === safeIndex;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Pilih ${p.platform}`}
                        aria-current={current ? "true" : undefined}
                        className="p-1.5 bg-transparent border-0 flex items-center justify-center"
                        style={{ cursor: "pointer", touchAction: "manipulation" }}
                      >
                        <span
                          className="block rounded-full transition-all"
                          style={{
                            width: "7px",
                            height: current ? "24px" : "7px",
                            backgroundColor: current
                              ? "#ff6a16"
                              : "rgba(255,255,255,0.28)",
                          }}
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Platform berikutnya (geser ke bawah)"
                  className="w-11 h-11 rounded-full bg-white/[0.06] hover:bg-[#ff6a16] hover:text-[#111114] text-white border border-white/15 flex items-center justify-center transition-colors"
                  style={{ touchAction: "manipulation" }}
                >
                  <i className="fa-regular fa-chevron-down text-xs"></i>
                </button>
              </div>

              {/* Vertical Up-Down 3D Card Stage */}
              <div
                className="relative w-[250px] sm:w-[290px] h-[390px] sm:h-[430px] flex items-center justify-center"
                style={{ perspective: "1200px", touchAction: "pan-x" }}
                onPointerDown={(e) => {
                  swipeYRef.current = e.clientY;
                }}
                onPointerUp={(e) => {
                  if (swipeYRef.current === null) return;
                  const dy = e.clientY - swipeYRef.current;
                  swipeYRef.current = null;
                  if (Math.abs(dy) > 36) {
                    move(dy < 0 ? 1 : -1);
                  }
                }}
              >
                {platforms.map((item, idx) => {
                  const offset = getRelativeOffset(idx);
                  const isCenter = offset === 0;
                  const isPrev = offset === -1;
                  const isNext = offset === 1;
                  const visible = isCenter || isPrev || isNext;

                  let y = 0;
                  let z = -220;
                  let scale = 0.65;
                  let rotX = 0;
                  let opacity = 0;
                  let zIndex = 1;
                  let blur = 2;

                  if (isCenter) {
                    y = 0;
                    z = 0;
                    scale = 1;
                    rotX = 0;
                    opacity = 1;
                    zIndex = 15;
                    blur = 0;
                  } else if (isPrev) {
                    y = -132;
                    z = -120;
                    scale = 0.78;
                    rotX = 20;
                    opacity = 0.34;
                    zIndex = 6;
                    blur = 1.5;
                  } else if (isNext) {
                    y = 132;
                    z = -120;
                    scale = 0.78;
                    rotX = -20;
                    opacity = 0.34;
                    zIndex = 6;
                    blur = 1.5;
                  }

                  return (
                    <motion.div
                      key={item.id}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`${idx + 1} dari ${total}: ${item.platform}`}
                      aria-hidden={!visible}
                      onClick={() => {
                        if (isPrev) move(-1);
                        else if (isNext) move(1);
                      }}
                      animate={{
                        y,
                        z,
                        scale,
                        rotateX: rotX,
                        opacity,
                        filter: `blur(${blur}px)`,
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.15 }
                          : {
                              type: "spring",
                              stiffness: 210,
                              damping: 26,
                              mass: 0.9,
                            }
                      }
                      className="absolute"
                      style={{
                        zIndex,
                        pointerEvents: visible ? "auto" : "none",
                        cursor: isPrev || isNext ? "pointer" : "default",
                        transformStyle: "preserve-3d",
                      }}
                    >
                      <PocketCard3D item={item} isActive={isCenter} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Motion Text + Live Stats + GitHub 404 Contributions / Embed */}
          <div className="col-lg-7">
            <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-semibold text-[#ff6a16] tracking-wide">
              <span
                className="w-2 h-2 rounded-full bg-[#ff6a16]"
                aria-hidden="true"
              />
              <span>Ekosistem Media &amp; Publikasi</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePlatform.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }
                }
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Sub Text */}
                <p className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-white/60 mb-2">
                  {activePlatform.platform} • {activePlatform.subText}
                </p>

                {/* Main Judul */}
                <h2
                  className="section-title mb-4"
                  style={{ fontSize: "clamp(26px, 3.6vw, 48px)", lineHeight: 1.15 }}
                >
                  <span className="text-white">{activePlatform.mainTitle}</span>
                </h2>

                {/* Penjelasan Platform */}
                <p
                  className="text-white/75 mb-6 max-w-2xl"
                  style={{ fontSize: "15px", lineHeight: 1.75 }}
                >
                  {activePlatform.description}
                </p>

                {/* Animated Stats Grid */}
                <div className="grid grid-cols-3 gap-3 sm:gap-6 py-4 px-4 sm:px-6 rounded-2xl bg-black/30 border border-white/10 mb-5">
                  {activePlatform.stats.map((stat, sIdx) => (
                    <div
                      key={stat.label}
                      className={
                        sIdx > 0 ? "border-l border-white/10 pl-3 sm:pl-6" : ""
                      }
                    >
                      <MotionAnimatedStat
                        stat={stat}
                        accentHex={activePlatform.accentHex}
                      />
                    </div>
                  ))}
                </div>

                {/* Live GitHub Contributions Activity (404 contributions in the last year) */}
                {activePlatform.id === "github" && (
                  <GithubActivityPanel data={githubData} />
                )}

                {/* Action Buttons: Visit Profile (when public URL exists) + Optional Official Embed Modal */}
                {(activePlatform.url || activePlatform.embedUrl) && (
                  <div className="flex flex-wrap items-center gap-3">
                    {activePlatform.url && (
                      <a
                        href={activePlatform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-1 text-decoration-none"
                      >
                        Kunjungi {activePlatform.platform}{" "}
                        <i className="fa-regular fa-arrow-up-right ms-1"></i>
                      </a>
                    )}

                    {activePlatform.embedUrl && (
                      <button
                        type="button"
                        onClick={() => setEmbedModalPlatform(activePlatform)}
                        className="px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/15 border border-white/15 text-xs sm:text-sm font-semibold text-white transition-colors min-h-[44px]"
                        style={{ touchAction: "manipulation" }}
                      >
                        {activePlatform.embedLabel || "Lihat Embed"}
                      </button>
                    )}
                  </div>
                )}

                {activePlatform.note && (
                  <p className="text-xs text-white/50 mt-3 mb-0">
                    * {activePlatform.note}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Live Embed Dialog for Instagram & TikTok */}
      {embedModalPlatform && embedModalPlatform.embedUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Embed ${embedModalPlatform.platform}`}
          className="fixed inset-0 flex items-center justify-center p-4"
          style={{
            zIndex: 99999,
            backgroundColor: "rgba(6, 6, 8, 0.9)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
          onClick={() => setEmbedModalPlatform(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-[24px] border border-white/15 bg-[#121216] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold text-[#ff6a16] uppercase tracking-wider block">
                  Live Embed
                </span>
                <h3 className="text-base font-bold text-white mb-0">
                  {embedModalPlatform.platform} ({embedModalPlatform.handle})
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {embedModalPlatform.url && (
                  <a
                    href={embedModalPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-full bg-white/10 hover:bg-[#ff6a16] hover:text-[#111114] text-xs font-semibold text-white no-underline transition-colors min-h-[40px] inline-flex items-center"
                  >
                    Buka Asli ↗
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setEmbedModalPlatform(null)}
                  aria-label="Tutup embed"
                  className="w-10 h-10 rounded-full bg-black/60 hover:bg-[#ff6a16] hover:text-[#111114] text-white border border-white/15 flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="w-full h-[70vh] max-h-[560px] bg-white">
              <iframe
                src={embedModalPlatform.embedUrl}
                title={`Embed profil ${embedModalPlatform.platform}`}
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
};

export default SocialMediaEcosystem;
