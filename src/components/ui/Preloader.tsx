"use client";

import React, { useEffect, useRef, useState } from "react";

export interface PreloaderProps {
  tagline?: string;
  logoSrc?: string;
  targetLogoId?: string;
}

type IntroPhase = "loading" | "tagline" | "logo" | "flying" | "fading" | "done";

export const Preloader: React.FC<PreloaderProps> = ({
  tagline = "RIZZ DEV",
  logoSrc = "/logos/logo-rizz-white.png",
  targetLogoId = "navbar-logo",
}) => {
  const [phase, setPhase] = useState<IntroPhase>("loading");
  const [progress, setProgress] = useState(0);
  const [flyTransform, setFlyTransform] = useState<string | null>(null);
  const introLogoRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers: number[] = [];
    let rafId = 0;

    if (reducedMotion) {
      setProgress(100);
      setPhase("fading");
      timers.push(
        window.setTimeout(() => {
          document.body.style.overflow = prevOverflow;
          setPhase("done");
        }, 250)
      );

      return () => {
        timers.forEach((id) => window.clearTimeout(id));
        document.body.style.overflow = prevOverflow;
      };
    }

    // Hide the target navbar logo subtly until the flying logo lands on it
    const navLogoInitial = document.getElementById(targetLogoId);
    if (navLogoInitial) {
      navLogoInitial.style.opacity = "0";
    }

    // Phase 1: Smooth 0% -> 100% progress counter (~900ms)
    const loadStart = performance.now();
    const loadDuration = 900;

    const stepLoader = (now: number) => {
      const t = Math.min(1, (now - loadStart) / loadDuration);
      // Slight easeOutQuad so the last numbers feel crisp
      const eased = 1 - (1 - t) * (1 - t);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(stepLoader);
      } else {
        // Phase 2: Reveal tagline
        timers.push(
          window.setTimeout(() => {
            setPhase("tagline");
          }, 120)
        );

        // Phase 3: Hide tagline & reveal center RIZZ logo
        timers.push(
          window.setTimeout(() => {
            setPhase("logo");
          }, 950)
        );

        // Phase 4: Measure exact center-to-center delta & fly into navbar logo
        timers.push(
          window.setTimeout(() => {
            const introEl = introLogoRef.current;
            const navEl = document.getElementById(targetLogoId);

            if (introEl && navEl) {
              const logoRect = introEl.getBoundingClientRect();
              const navRect = navEl.getBoundingClientRect();

              if (logoRect.width > 0 && navRect.height > 0) {
                const dx =
                  navRect.left +
                  navRect.width / 2 -
                  (logoRect.left + logoRect.width / 2);
                const dy =
                  navRect.top +
                  navRect.height / 2 -
                  (logoRect.top + logoRect.height / 2);
                const targetScale = navRect.height / logoRect.height;

                setFlyTransform(
                  `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(${targetScale})`
                );
              }
            }

            setPhase("flying");
          }, 1750)
        );

        // Phase 5: Reveal navbar logo with glow & fade overlay away
        timers.push(
          window.setTimeout(() => {
            const navEl = document.getElementById(targetLogoId);
            if (navEl) {
              navEl.style.opacity = "1";
              navEl.classList.add("logo-glow");
              timers.push(
                window.setTimeout(() => {
                  navEl.classList.remove("logo-glow");
                }, 700)
              );
            }
            setPhase("fading");
          }, 2450)
        );

        // Phase 6: Unmount overlay & restore scroll
        timers.push(
          window.setTimeout(() => {
            document.body.style.overflow = prevOverflow;
            setPhase("done");
          }, 2950)
        );
      }
    };

    rafId = requestAnimationFrame(stepLoader);

    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((id) => window.clearTimeout(id));
      document.body.style.overflow = prevOverflow;
      const navEl = document.getElementById(targetLogoId);
      if (navEl) {
        navEl.style.opacity = "1";
        navEl.classList.remove("logo-glow");
      }
    };
  }, [targetLogoId]);

  if (phase === "done") return null;

  const showLoader = phase === "loading";
  const showTagline = phase === "tagline";
  const hideTagline =
    phase === "logo" || phase === "flying" || phase === "fading";
  const showLogo = phase === "logo" || phase === "flying" || phase === "fading";
  const isFadingOut = phase === "fading";

  return (
    <div
      id="intro"
      className="preloader"
      aria-hidden={isFadingOut}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: "#111013",
        opacity: isFadingOut ? 0 : 1,
        pointerEvents: isFadingOut ? "none" : "auto",
        transition: "opacity 0.5s ease",
      }}
    >
      {/* Subtle ambient glow matching site dark + #ff6a16 palette */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-25%",
          background:
            "radial-gradient(circle at 25% 30%, rgba(255, 106, 22, 0.12), transparent 44%), radial-gradient(circle at 75% 70%, rgba(255, 255, 255, 0.06), transparent 46%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      {/* Stage 1: 0% -> 100% Counter & Progress Bar */}
      <div
        style={{
          position: "relative",
          zIndex: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: showLoader ? 1 : 0,
          transform: showLoader ? "translateY(0)" : "translateY(-14px)",
          transition: "opacity 0.35s ease, transform 0.35s ease",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontSize: "clamp(2.6rem, 7vw, 4.5rem)",
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: "24px",
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "-0.02em",
          }}
        >
          {progress}%
        </div>
        <div
          style={{
            width: "min(72vw, 320px)",
            height: "6px",
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            borderRadius: "999px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              backgroundColor: "#ff6a16",
              borderRadius: "999px",
              transition: "width 0.04s linear",
            }}
          />
        </div>
      </div>

      {/* Stage 2: Tagline Slide Up */}
      <p
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          zIndex: 5,
          margin: 0,
          color: "#ffffff",
          fontSize: "clamp(1.1rem, 3.2vw, 1.85rem)",
          fontWeight: 600,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          textAlign: "center",
          whiteSpace: "nowrap",
          opacity: showTagline ? 1 : 0,
          transform: showTagline
            ? "translate(-50%, -50%) translateY(0)"
            : hideTagline
              ? "translate(-50%, -50%) translateY(-28px)"
              : "translate(-50%, -50%) translateY(28px)",
          transition: "opacity 0.55s ease, transform 0.55s ease",
          pointerEvents: "none",
        }}
      >
        {tagline}
      </p>

      {/* Stage 3 & 4: Existing RIZZ Logo Overlay -> Flies Into Navbar Logo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={introLogoRef}
        src={logoSrc}
        alt="RIZZ Logo"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          zIndex: 6,
          width: "clamp(140px, 28vw, 220px)",
          height: "auto",
          objectFit: "contain",
          mixBlendMode: "screen",
          opacity: phase === "fading" ? 0 : showLogo ? 1 : 0,
          transform:
            phase === "flying" || phase === "fading"
              ? flyTransform || "translate(-50%, -50%) scale(0.3)"
              : showLogo
                ? "translate(-50%, -50%) scale(1)"
                : "translate(-50%, -50%) scale(0.82)",
          transition:
            phase === "flying" || phase === "fading"
              ? "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease"
              : "opacity 0.55s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

export default Preloader;
