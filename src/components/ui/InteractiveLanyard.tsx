"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";

export type CardVariant = "dark" | "light";

export interface InteractiveLanyardProps {
  accentColor?: string;
  brandLogoSrc?: string;
  darkCardSrc?: string;
  lightCardSrc?: string;
  /** Optional explicit override; when omitted, automatically follows body/html theme (.light-bg vs .dark-bg) */
  variant?: CardVariant;
  /** Element ref inside the right column used to center the lanyard anchor X (and top Y on mobile) */
  anchorSlotRef: React.RefObject<HTMLDivElement | null>;
  /** Full section ref so the lanyard canvas spans naturally from the very top seam */
  containerRef: React.RefObject<HTMLElement | null>;
}

interface Point {
  x: number;
  y: number;
  oldx: number;
  oldy: number;
  pinned: boolean;
}

interface Corner {
  x: number;
  y: number;
}

const GRAVITY = 0.62;
const DAMPING = 0.985;
const CONSTRAINT_ITERATIONS = 10;
const ROPE_SEGMENTS = 7;
const INTRO_DURATION = 950;
// Cropped card-1.webp & card-2.webp dimensions: 800 x 1758
const CARD_ASPECT = 800 / 1758;
// Exact strap stub width ratio inside the cropped card image (168 / 1052)
const STRAP_WIDTH_RATIO = 168 / 1052;
// Where the rectangular ID card body begins below the carabiner clip (600 / 2312)
const CARD_BODY_TOP_RATIO = 600 / 2312;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function pointInPolygon(px: number, py: number, poly: Corner[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x;
    const yi = poly[i].y;
    const xj = poly[j].x;
    const yj = poly[j].y;
    const intersect =
      yi > py !== yj > py &&
      px < ((xj - xi) * (py - yi)) / (yj - yi || 0.0001) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function detectPageTheme(): CardVariant {
  if (typeof document === "undefined") return "dark";
  const body = document.body;
  const html = document.documentElement;
  const isLight =
    body.classList.contains("light-bg") ||
    body.classList.contains("light") ||
    html.classList.contains("light-bg") ||
    html.classList.contains("light") ||
    body.getAttribute("data-theme") === "light" ||
    html.getAttribute("data-theme") === "light";
  return isLight ? "light" : "dark";
}

export const InteractiveLanyard: React.FC<InteractiveLanyardProps> = ({
  accentColor = "#ff6a16",
  brandLogoSrc = "/logos/logo-rizz-white.png",
  darkCardSrc = "/lanyard/card-1.webp",
  lightCardSrc = "/lanyard/card-2.webp",
  variant,
  anchorSlotRef,
  containerRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [detectedVariant, setDetectedVariant] = useState<CardVariant>("dark");
  const [isDragging, setIsDragging] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    if (variant) return;
    const sync = () => setDetectedVariant(detectPageTheme());
    sync();

    const observer = new MutationObserver(sync);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => observer.disconnect();
  }, [variant]);

  const resolvedVariant = variant ?? detectedVariant;
  const activeCardSrc = resolvedVariant === "dark" ? darkCardSrc : lightCardSrc;

  const simRef = useRef({
    width: 0,
    height: 0,
    dpr: 1,
    cardW: 250,
    cardH: 550,
    segLen: 18,
    anchorXPos: 600,
    anchorRestY: -22,
    points: [] as Point[],
    segLens: [] as number[],
    hookIndex: ROPE_SEGMENTS - 1,
    bobIndex: ROPE_SEGMENTS,
    introStartTime: null as number | null,
    dragged: null as Point | null,
    pointer: { x: 0, y: 0 },
    hoverPointer: { x: 0, y: 0, active: false },
    dragOffset: { x: 0, y: 0 },
    cardCorners: null as Corner[] | null,
    yaw: 0,
    yawVel: 0,
    pitch: 0,
    lastTime: 0,
    reducedMotion: false,
    cardImg: null as HTMLImageElement | null,
    logoImg: null as HTMLImageElement | null,
    accentColor,
  });

  simRef.current.accentColor = accentColor;

  const computeAnchorPosition = useCallback(() => {
    const s = simRef.current;
    const container = containerRef.current;
    const slot = anchorSlotRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const isStacked = window.innerWidth < 992;

    if (slot) {
      const sRect = slot.getBoundingClientRect();
      s.anchorXPos = sRect.left - cRect.left + sRect.width / 2;
      s.anchorRestY = isStacked ? sRect.top - cRect.top - 10 : -22;
    } else {
      s.anchorXPos = s.width * 0.7;
      s.anchorRestY = -22;
    }
  }, [anchorSlotRef, containerRef]);

  const buildChain = useCallback(
    (kickX = -65, bobKickX = -85) => {
      const s = simRef.current;
      if (!s.width || !s.height) return;

      computeAnchorPosition();
      s.points = [];
      s.segLens = [];

      const startX = s.anchorXPos;
      const startY = s.anchorRestY - Math.max(220, s.height * 0.34);

      for (let i = 0; i < ROPE_SEGMENTS; i++) {
        const swingKick = kickX * (i / ROPE_SEGMENTS);
        const x = startX + swingKick;
        const y = startY + i * s.segLen;
        s.points.push({ x, y, oldx: x, oldy: y, pinned: i === 0 });
        if (i > 0) s.segLens.push(s.segLen);
      }
      s.hookIndex = ROPE_SEGMENTS - 1;

      const hook = s.points[s.hookIndex];
      const bobX = hook.x + bobKickX * 0.3;
      const bobY = hook.y + s.cardH * 0.6;
      s.points.push({
        x: bobX,
        y: bobY,
        oldx: bobX,
        oldy: bobY,
        pinned: false,
      });
      s.segLens.push(s.cardH);
      s.bobIndex = s.points.length - 1;
      s.introStartTime = performance.now();
      s.yaw = 0.14;
      s.yawVel = -0.014;
    },
    [computeAnchorPosition]
  );

  const applyImpulse = useCallback((vx: number, vy = 0, label?: string) => {
    const s = simRef.current;
    const bob = s.points[s.bobIndex];
    const hook = s.points[s.hookIndex];
    if (!bob || !hook) return;
    bob.oldx = bob.x - vx;
    bob.oldy = bob.y - vy;
    hook.oldx = hook.x - vx * 0.45;
    s.yawVel += vx * 0.008;
    if (label) setAnnouncement(label);
  }, []);

  // Gently swing card when active theme variant changes
  const prevVariantRef = useRef(resolvedVariant);
  useEffect(() => {
    if (prevVariantRef.current !== resolvedVariant) {
      prevVariantRef.current = resolvedVariant;
      applyImpulse(
        resolvedVariant === "dark" ? 20 : -20,
        -3,
        resolvedVariant === "dark"
          ? "Menampilkan kartu Business Owner versi gelap."
          : "Menampilkan kartu Business Owner versi terang."
      );
    }
  }, [resolvedVariant, applyImpulse]);

  // Load card & brand logo images
  useEffect(() => {
    setImageReady(false);
    setImageError(false);

    const card = new Image();
    const logo = new Image();

    card.onload = () => {
      simRef.current.cardImg = card;
      setImageReady(true);
    };
    card.onerror = () => {
      setImageError(true);
    };
    logo.onload = () => {
      simRef.current.logoImg = logo;
    };

    card.src = activeCardSrc;
    logo.src = brandLogoSrc;
  }, [activeCardSrc, brandLogoSrc]);

  // Physics & Canvas render loop
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    simRef.current.reducedMotion = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      simRef.current.reducedMotion = e.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const resize = () => {
      const s = simRef.current;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      s.dpr = Math.min(window.devicePixelRatio || 1, 2);
      s.width = rect.width;
      s.height = rect.height;

      canvas.width = Math.round(s.width * s.dpr);
      canvas.height = Math.round(s.height * s.dpr);
      canvas.style.width = `${s.width}px`;
      canvas.style.height = `${s.height}px`;
      ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);

      const isStacked = window.innerWidth < 992;
      const slot = anchorSlotRef.current;
      const slotH = slot ? slot.getBoundingClientRect().height : s.height;

      // Larger, natural card scale matching the cropped 800x1758 silhouette
      s.cardH = isStacked
        ? Math.max(360, Math.min(460, slotH * 0.78))
        : Math.max(480, Math.min(575, s.height * 0.8));
      s.cardW = s.cardH * CARD_ASPECT;
      s.segLen = isStacked
        ? Math.max(14, Math.min(20, slotH * 0.032))
        : Math.max(15, Math.min(22, s.height * 0.026));

      computeAnchorPosition();

      if (!s.points.length) {
        buildChain();
      } else {
        s.points[0].x = s.anchorXPos;
        for (let i = 0; i < s.segLens.length - 1; i++) {
          s.segLens[i] = s.segLen;
        }
        s.segLens[s.segLens.length - 1] = s.cardH;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);
    if (anchorSlotRef.current) ro.observe(anchorSlotRef.current);

    let rafId = 0;
    let active = true;

    const getAnchorY = (now: number) => {
      const s = simRef.current;
      if (s.introStartTime === null || s.reducedMotion) return s.anchorRestY;
      const t = Math.min(1, (now - s.introStartTime) / INTRO_DURATION);
      const startY = s.anchorRestY - Math.max(220, s.height * 0.34);
      return startY + (s.anchorRestY - startY) * easeOutCubic(t);
    };

    const drawRibbon = () => {
      const s = simRef.current;
      if (s.points.length < 2) return;

      // Match the exact width of the black strap stub at the top of card-1/card-2
      const lanW = Math.max(28, s.cardW * STRAP_WIDTH_RATIO);
      const left: Corner[] = [];
      const right: Corner[] = [];

      for (let i = 0; i <= s.hookIndex; i++) {
        const prev = s.points[Math.max(i - 1, 0)];
        const next = s.points[Math.min(i + 1, s.hookIndex)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        left.push({
          x: s.points[i].x + nx * lanW * 0.5,
          y: s.points[i].y + ny * lanW * 0.5,
        });
        right.push({
          x: s.points[i].x - nx * lanW * 0.5,
          y: s.points[i].y - ny * lanW * 0.5,
        });
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(left[0].x, left[0].y);
      for (let i = 1; i < left.length; i++) ctx.lineTo(left[i].x, left[i].y);
      for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i].x, right[i].y);
      ctx.closePath();

      const topMid = s.points[0];
      const hook = s.points[s.hookIndex];
      const midX = (topMid.x + hook.x) * 0.5;
      const midY = (topMid.y + hook.y) * 0.5;
      const rdx = hook.x - topMid.x;
      const rdy = hook.y - topMid.y;
      const rlen = Math.hypot(rdx, rdy) || 1;
      const rnx = -rdy / rlen;
      const rny = rdx / rlen;

      const grad = ctx.createLinearGradient(
        midX - rnx * lanW * 0.5,
        midY - rny * lanW * 0.5,
        midX + rnx * lanW * 0.5,
        midY + rny * lanW * 0.5
      );
      grad.addColorStop(0, "#0b0b0d");
      grad.addColorStop(0.18, "#222227");
      grad.addColorStop(0.5, "#151519");
      grad.addColorStop(0.82, "#24242a");
      grad.addColorStop(1, "#09090b");

      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetX = 4;
      ctx.fillStyle = grad;
      ctx.fill();

      // Subtle nylon edge stitching matching the baked-in strap stub
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle RIZZ brand marks along the ribbon
      let carried = 0;
      const labelGap = 40;
      let labelIndex = 0;
      const logo = s.logoImg;

      for (let i = 0; i < s.hookIndex; i++) {
        const a = s.points[i];
        const b = s.points[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const segLength = Math.hypot(dx, dy) || 1;
        const angle = Math.atan2(dy, dx) + Math.PI / 2;
        let d = carried;

        while (d < segLength) {
          const t = d / segLength;
          const px = a.x + dx * t;
          const py = a.y + dy * t;

          if (labelIndex % 2 === 0 && py > 4) {
            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(angle);
            ctx.globalAlpha = 0.7;
            if (logo && logo.complete && logo.naturalWidth > 0) {
              const logoW = lanW * 0.65;
              const logoH = logoW * (logo.naturalHeight / logo.naturalWidth);
              ctx.drawImage(logo, -logoW / 2, -logoH / 2, logoW, logoH);
            } else {
              ctx.fillStyle = s.accentColor;
              ctx.font = "700 8px sans-serif";
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.fillText("RIZZ", 0, 0);
            }
            ctx.restore();
          }
          labelIndex++;
          d += labelGap;
        }
        carried = d - segLength;
      }

      ctx.restore();
    };

    const drawCard = () => {
      const s = simRef.current;
      const hook = s.points[s.hookIndex];
      const bob = s.points[s.bobIndex];
      if (!hook || !bob) return;

      const dx = bob.x - hook.x;
      const dy = bob.y - hook.y;
      const swingAngle = Math.atan2(dy, dx) - Math.PI / 2;

      const scaleX = Math.max(0.76, Math.cos(s.yaw));
      const scaleY = Math.max(0.92, Math.cos(s.pitch));
      const drawW = s.cardW * scaleX;
      const drawH = s.cardH * scaleY;
      // Overlap slightly (-6px) so the procedural ribbon joins seamlessly into the card's strap stub
      const ox = hook.x;
      const oy = hook.y - 6;

      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(swingAngle);

      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 34;
      ctx.shadowOffsetX = Math.sin(s.yaw) * 18;
      ctx.shadowOffsetY = 20;

      // 3D card body rim thickness when tilted horizontally
      const bodyTop = drawH * CARD_BODY_TOP_RATIO;
      const bodyHeight = drawH - bodyTop;
      const edgeOffset = Math.sin(s.yaw) * 8;
      if (Math.abs(edgeOffset) > 0.6) {
        ctx.fillStyle = "#22252c";
        ctx.beginPath();
        ctx.roundRect(
          -drawW / 2 + edgeOffset,
          bodyTop + 2,
          drawW,
          bodyHeight - 4,
          16
        );
        ctx.fill();
      }

      if (s.cardImg && s.cardImg.complete && s.cardImg.naturalWidth > 0) {
        ctx.drawImage(s.cardImg, -drawW / 2, 0, drawW, drawH);

        // Specular gloss sweep across the card body (never over transparent clip area)
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        const sheenPos = 0.5 + Math.sin(s.yaw * 2.2) * 0.35;
        const sheenGrad = ctx.createLinearGradient(
          -drawW / 2,
          bodyTop,
          drawW / 2,
          drawH
        );
        sheenGrad.addColorStop(0, "rgba(255,255,255,0)");
        sheenGrad.addColorStop(Math.max(0.05, sheenPos - 0.18), "rgba(255,255,255,0)");
        sheenGrad.addColorStop(sheenPos, "rgba(255,255,255,0.11)");
        sheenGrad.addColorStop(Math.min(0.95, sheenPos + 0.18), "rgba(255,255,255,0)");
        sheenGrad.addColorStop(1, "rgba(255,255,255,0)");

        ctx.fillStyle = sheenGrad;
        ctx.beginPath();
        ctx.roundRect(-drawW / 2, bodyTop + 2, drawW, bodyHeight - 4, 16);
        ctx.fill();
      } else {
        ctx.fillStyle = "#16181d";
        ctx.strokeStyle = "rgba(255,255,255,0.16)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-drawW / 2, bodyTop, drawW, bodyHeight, 16);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();

      const cos = Math.cos(swingAngle);
      const sin = Math.sin(swingAngle);
      const corner = (lx: number, ly: number): Corner => ({
        x: ox + lx * cos - ly * sin,
        y: oy + lx * sin + ly * cos,
      });

      s.cardCorners = [
        corner(-drawW / 2, 0),
        corner(drawW / 2, 0),
        corner(drawW / 2, drawH),
        corner(-drawW / 2, drawH),
      ];
    };

    const tick = (now: number) => {
      if (!active) return;
      const s = simRef.current;

      const dtMs = s.lastTime ? now - s.lastTime : 16.67;
      s.lastTime = now;
      const dtScale = Math.max(0.5, Math.min(1.5, dtMs / 16.67));

      if (s.dragged) {
        s.dragged.oldx = s.dragged.x;
        s.dragged.oldy = s.dragged.y;
        s.dragged.x = s.pointer.x - s.dragOffset.x;
        s.dragged.y = s.pointer.y - s.dragOffset.y;
      }

      for (let i = 0; i < s.points.length; i++) {
        const p = s.points[i];
        if (p.pinned || p === s.dragged) continue;

        const localDamping = DAMPING - i * 0.002;
        const vx = (p.x - p.oldx) * localDamping;
        const vy = (p.y - p.oldy) * localDamping;
        p.oldx = p.x;
        p.oldy = p.y;
        p.x += vx * dtScale;
        p.y += vy * dtScale + GRAVITY * dtScale;

        if (!s.reducedMotion) {
          p.x += Math.sin(now * 0.001 + i * 0.6) * 0.03 * dtScale;
        }
      }

      for (let iter = 0; iter < CONSTRAINT_ITERATIONS; iter++) {
        for (let i = 0; i < s.points.length - 1; i++) {
          const p1 = s.points[i];
          const p2 = s.points[i + 1];
          const restLen =
            s.segLens[i] *
            (1 + Math.min(0.015, Math.abs(p1.y - p2.y) * 0.00008));
          const stiffness = 1 - (i / s.hookIndex) * 0.25;

          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
          const diff = (dist - restLen) / dist;

          const p1Locked = p1.pinned || p1 === s.dragged;
          const p2Locked = p2.pinned || p2 === s.dragged;
          if (p1Locked && p2Locked) continue;

          const offX = dx * 0.5 * diff * stiffness;
          const offY = dy * 0.5 * diff * stiffness;

          if (!p1Locked) {
            p1.x += offX;
            p1.y += offY;
          }
          if (!p2Locked) {
            p2.x -= offX;
            p2.y -= offY;
          }
        }
        if (s.points.length) {
          computeAnchorPosition();
          s.points[0].x = s.anchorXPos;
          s.points[0].y = getAnchorY(now);
        }
      }

      const bob = s.points[s.bobIndex];
      const hook = s.points[s.hookIndex];
      if (bob && hook) {
        const bobVx = bob.x - bob.oldx;
        let targetYaw = Math.max(-0.44, Math.min(0.44, bobVx * 0.028));
        let targetPitch = 0;

        if (s.hoverPointer.active && !s.dragged) {
          const relX = (s.hoverPointer.x - hook.x) / (s.cardW * 0.65);
          const relY =
            (s.hoverPointer.y - (hook.y + s.cardH * 0.55)) / (s.cardH * 0.6);
          targetYaw += Math.max(-0.24, Math.min(0.24, relX * 0.22));
          targetPitch = Math.max(-0.16, Math.min(0.16, -relY * 0.14));
        }

        s.yawVel = (s.yawVel + (targetYaw - s.yaw) * 0.09) * 0.84;
        s.yaw += s.yawVel * dtScale;
        s.pitch += (targetPitch - s.pitch) * 0.12 * dtScale;
      }

      ctx.clearRect(0, 0, s.width, s.height);
      drawRibbon();
      drawCard();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, [anchorSlotRef, buildChain, computeAnchorPosition, containerRef]);

  const getCanvasPoint = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    const s = simRef.current;
    if (!s.points.length) return;

    const p = getCanvasPoint(e.clientX, e.clientY);
    s.pointer = p;

    if (s.cardCorners && pointInPolygon(p.x, p.y, s.cardCorners)) {
      s.dragged = s.points[s.bobIndex];
      s.dragOffset.x = p.x - s.dragged.x;
      s.dragOffset.y = p.y - s.dragged.y;
    } else {
      let best: Point | null = null;
      let bestDist = 36;
      for (let i = 1; i < s.points.length; i++) {
        const d = Math.hypot(s.points[i].x - p.x, s.points[i].y - p.y);
        if (d < bestDist) {
          bestDist = d;
          best = s.points[i];
        }
      }
      s.dragged = best;
      if (best) {
        s.dragOffset.x = p.x - best.x;
        s.dragOffset.y = p.y - best.y;
      }
    }

    if (s.dragged) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const s = simRef.current;
    const p = getCanvasPoint(e.clientX, e.clientY);
    s.hoverPointer = { x: p.x, y: p.y, active: true };
    if (s.dragged) {
      s.pointer = p;
    }
  };

  const stopDragging = () => {
    simRef.current.dragged = null;
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    simRef.current.hoverPointer.active = false;
  };

  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      applyImpulse(-28, -4, "Kartu lanyard diayunkan ke kiri.");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      applyImpulse(28, -4, "Kartu lanyard diayunkan ke kanan.");
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      applyImpulse(-36, -8, "Kartu lanyard diayunkan.");
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label="Kartu ID lanyard 3D interaktif. Tarik dengan mouse atau sentuhan, atau tekan panah kiri, panah kanan, atau spasi untuk mengayunkan kartu."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onLostPointerCapture={stopDragging}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleCanvasKeyDown}
        className="position-absolute top-0 start-0 w-100 h-100 outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-inset"
        style={{
          zIndex: 15,
          touchAction: "none",
          userSelect: "none",
          WebkitUserSelect: "none",
          cursor: isDragging ? "grabbing" : "grab",
        }}
      />

      {!imageReady && !imageError && (
        <div
          className="pointer-events-none position-absolute bottom-4 end-4 text-xs text-white/60"
          style={{ zIndex: 16 }}
        >
          Memuat kartu lanyard...
        </div>
      )}

      {imageError && (
        <div
          className="position-absolute bottom-4 end-4 px-3 py-2 rounded-lg bg-black/70 border border-white/15 text-xs text-white/80"
          style={{ zIndex: 25 }}
        >
          Gagal memuat aset kartu lanyard.
        </div>
      )}

      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </>
  );
};

export default InteractiveLanyard;
