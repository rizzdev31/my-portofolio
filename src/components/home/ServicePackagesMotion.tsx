"use client";

import React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

export interface BusinessOfferCard {
  id: "starter-free-hosting" | "scale-custom";
  notchLabel: string;
  brandLabel: string;
  title: string;
  specs: { label: string; value: string }[];
  description: string;
  bottomValue: string;
  ctaLabel: string;
  accent?: boolean;
}

export const BUSINESS_OFFER_CARDS: BusinessOfferCard[] = [
  {
    id: "starter-free-hosting",
    notchLabel: "GRATIS HOSTING",
    brandLabel: "Rizz Digital",
    title: "Paket Mulai Cepat",
    specs: [
      { label: "CPU", value: "1 Core" },
      { label: "RAM", value: "1 GB" },
      { label: "Storage", value: "8 GB" },
    ],
    description:
      "Alur simpel: konsultasikan kebutuhan Anda, deal, dan bisnis digital langsung jalan lengkap dengan gratis hosting server siap pakai.",
    bottomValue: "Gratis Hosting",
    ctaLabel: "Konsultasikan",
  },
  {
    id: "scale-custom",
    notchLabel: "CUSTOM SCALE",
    brandLabel: "Rizz Enterprise",
    title: "Upgrade Sesuai Deal",
    specs: [
      { label: "Server", value: "Fleksibel" },
      { label: "Sistem", value: "Custom Web" },
      { label: "Alur", value: "Siap Jalan" },
    ],
    description:
      "Memenuhi kebutuhan lebih banyak dengan kapasitas server serta fitur yang bisa di-up kapan saja sesuai kesepakatan bersama.",
    bottomValue: "Sesuai Kesepakatan",
    ctaLabel: "Diskusi Deal",
    accent: true,
  },
];

function NotchFillet({ position }: { position: "left" | "bottom" }) {
  // Inverted concave corner fillet matching #0a0a0a section background
  if (position === "left") {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 -left-[22px]"
      >
        <path d="M22 0H0C12.1503 0 22 9.84974 22 22V0Z" fill="#0a0a0a" />
      </svg>
    );
  }
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[22px] right-0"
    >
      <path d="M22 0H0C12.1503 0 22 9.84974 22 22V0Z" fill="#0a0a0a" />
    </svg>
  );
}

interface OfferCard3DProps {
  card: BusinessOfferCard;
  index: number;
  whatsappNumber: string;
}

const OfferCard3D: React.FC<OfferCard3DProps> = ({
  card,
  index,
  whatsappNumber,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Smooth 3D tilt + pointer specular light
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const spotX = useMotionValue(160);
  const spotY = useMotionValue(120);

  const smoothTiltX = useSpring(
    useTransform(normY, [-0.5, 0.5], [7, -7]),
    { stiffness: 220, damping: 24 }
  );
  const smoothTiltY = useSpring(
    useTransform(normX, [-0.5, 0.5], [-8, 8]),
    { stiffness: 220, damping: 24 }
  );
  const smoothSpotX = useSpring(spotX, { stiffness: 240, damping: 26 });
  const smoothSpotY = useSpring(spotY, { stiffness: 240, damping: 26 });

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${smoothSpotX}px ${smoothSpotY}px, rgba(255, 255, 255, 0.11), transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    normX.set(px / rect.width - 0.5);
    normY.set(py / rect.height - 0.5);
    spotX.set(px);
    spotY.set(py);
  };

  const handlePointerLeave = () => {
    normX.set(0);
    normY.set(0);
  };

  const waHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Halo Rifqi, saya ingin konsultasi "${card.title}" (${card.notchLabel}).`
  )}`;

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className="w-full"
    >
      <motion.article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: smoothTiltX,
                rotateY: smoothTiltY,
                transformStyle: "preserve-3d",
              }
        }
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        className="group relative rounded-[26px] shadow-[0_24px_55px_rgba(0,0,0,0.68)]"
      >
        {/* Top-Right Cutout Pocket + Floating Pill Badge (matches reference notch) */}
        <div
          className="absolute top-0 right-0 z-20 bg-[#0a0a0a] rounded-bl-[22px] pl-2.5 pb-2.5"
          style={{
            transform: prefersReducedMotion ? undefined : "translateZ(22px)",
          }}
        >
          <NotchFillet position="left" />
          <NotchFillet position="bottom" />

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1f2024] border border-white/15 shadow-lg">
            <svg
              width="13"
              height="13"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2.5 11.5L1.5 4.5L5.2 7.2L8 3L10.8 7.2L14.5 4.5L13.5 11.5H2.5Z"
                fill={card.accent ? "#ff6a16" : "#e5e7eb"}
              />
            </svg>
            <span className="text-[10px] font-bold tracking-wider uppercase text-white/90 whitespace-nowrap">
              {card.notchLabel}
            </span>
          </div>
        </div>

        {/* Abu-Hitam 3D Card Body */}
        <div
          className="relative overflow-hidden rounded-[26px] border border-white/[0.11]"
          style={{
            background:
              "linear-gradient(155deg, #2b2c30 0%, #191a1e 48%, #0f1012 100%)",
          }}
        >
          {/* Subtle top-left rim sheen */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: sheenBackground }}
            />
          )}

          {/* Upper Body */}
          <div className="p-5 sm:p-6">
            {/* Brand Icon + Name + Verified Badge (leaves room on right for notch) */}
            <div className="flex items-center gap-2.5 mb-4 pr-[148px] sm:pr-[164px]">
              <div className="w-8 h-8 rounded-xl bg-[#26272c] border border-white/15 flex items-center justify-center shrink-0 shadow-inner">
                {card.id === "starter-free-hosting" ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
                      stroke="#ffffff"
                      strokeWidth="1.8"
                    />
                  </svg>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 4V20M4 12H20"
                      stroke="#ff6a16"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                )}
              </div>

              <span className="text-sm font-medium text-white/90 truncate">
                {card.brandLabel}
              </span>

              {/* Verified badge */}
              <svg
                width="15"
                height="15"
                viewBox="0 0 20 20"
                fill="none"
                aria-label="Terverifikasi"
                className="shrink-0"
              >
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  fill={card.accent ? "#ff6a16" : "#d4d4d8"}
                />
                <path
                  d="M6.8 10.2L9 12.4L13.5 7.8"
                  stroke="#111114"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Title */}
            <h3
              className="text-xl sm:text-2xl font-semibold text-white mb-4 tracking-tight"
              style={{
                fontFamily: '"Inter Tight", sans-serif',
                transform: prefersReducedMotion ? undefined : "translateZ(14px)",
              }}
            >
              {card.title}
            </h3>

            {/* Compact 3-Column Spec Strip with Vertical Dividers (matches reference) */}
            <div className="grid grid-cols-3 border-y border-white/[0.08] py-3 mb-4">
              {card.specs.map((spec, sIdx) => (
                <div
                  key={spec.label}
                  className={`${
                    sIdx > 0 ? "border-l border-white/[0.12] pl-3 sm:pl-4" : ""
                  } pr-2 min-w-0`}
                >
                  <span className="block text-[11px] text-white/50 mb-0.5 truncate">
                    {spec.label}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold text-white truncate">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Concise 2-3 Line Description */}
            <p className="text-xs sm:text-[13px] text-white/65 leading-relaxed mb-0">
              {card.description}
            </p>
          </div>

          {/* Bottom Split Footer Band (darker charcoal-black base) */}
          <div className="px-5 sm:px-6 py-4 bg-[#0c0d0f]/80 border-t border-white/[0.07] flex items-center justify-between gap-3">
            <span className="text-base sm:text-lg font-bold text-white tracking-tight truncate">
              {card.bottomValue}
            </span>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold no-underline transition-all duration-300 min-h-[44px] ${
                card.accent
                  ? "bg-gradient-to-r from-[#ff7b2e] to-[#ff5e0a] text-[#111114] shadow-[0_6px_22px_rgba(255,106,22,0.38)] hover:brightness-110"
                  : "bg-gradient-to-r from-[#d4d4d8] to-[#ffffff] text-[#111114] shadow-[0_6px_22px_rgba(255,255,255,0.16)] hover:brightness-105"
              }`}
              style={{
                transform: prefersReducedMotion ? undefined : "translateZ(18px)",
              }}
            >
              {card.ctaLabel}
            </a>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
};

export interface ServicePackagesMotionProps {
  whatsappNumber: string;
}

export const ServicePackagesMotion: React.FC<ServicePackagesMotionProps> = ({
  whatsappNumber,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 max-w-5xl mx-auto">
      {BUSINESS_OFFER_CARDS.map((card, index) => (
        <OfferCard3D
          key={card.id}
          card={card}
          index={index}
          whatsappNumber={whatsappNumber}
        />
      ))}
    </div>
  );
};

export default ServicePackagesMotion;
