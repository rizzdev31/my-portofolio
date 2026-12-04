"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "motion/react";

export interface ParticleOrb3DProps {
  className?: string;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec3 aPosition;
  attribute float aSize;
  attribute float aSeed;
  attribute float aLayer;

  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uPixelRatio;
  uniform float uReducedMotion;

  varying float vBrightness;
  varying float vLayer;
  varying float vRim;

  mat3 rotateY(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(
      c, 0.0, s,
      0.0, 1.0, 0.0,
      -s, 0.0, c
    );
  }

  mat3 rotateX(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(
      1.0, 0.0, 0.0,
      0.0, c, -s,
      0.0, s, c
    );
  }

  void main() {
    float motionScale = mix(1.0, 0.05, uReducedMotion);
    float t = uTime * motionScale;

    // Gentle axial spin + subtle pointer tilt
    float spinY = t * 0.22 + uPointer.x * 0.35 * uPointerActive;
    float spinX = 0.24 + uPointer.y * 0.22 * uPointerActive;

    vec3 pos = aPosition;

    // Organic curl-like breathing per particle layer
    float wave1 = sin(pos.y * 3.4 + t * 0.9 + aSeed * 6.2831);
    float wave2 = cos(pos.x * 3.1 - t * 0.75 + aSeed * 12.566);
    float displace = (wave1 * 0.028 + wave2 * 0.022) * (0.4 + aLayer * 0.9);
    pos += normalize(pos + vec3(0.0001)) * displace;

    // Equatorial swirl drift for nebula band particles
    if (aLayer > 0.4 && aLayer < 0.8) {
      float bandAngle = t * 0.16 + aSeed * 0.5;
      float cb = cos(bandAngle);
      float sb = sin(bandAngle);
      pos.xz = mat2(cb, -sb, sb, cb) * pos.xz;
    }

    pos = rotateX(spinX) * rotateY(spinY) * pos;

    // Interactive pointer repulsion in view plane
    if (uPointerActive > 0.01) {
      vec2 toPtr = pos.xy - uPointer * 0.95;
      float dist = length(toPtr);
      float influence = smoothstep(0.55, 0.0, dist) * uPointerActive;
      pos.xy += normalize(toPtr + vec2(0.0001, 0.0001)) * influence * 0.18;
      pos.z += influence * 0.12;
    }

    // Perspective projection
    float camDist = 2.85;
    float zDepth = camDist - pos.z;
    vec2 projected = pos.xy / zDepth * 1.95;

    // Directional crescent lighting from upper-left + Fresnel rim
    vec3 normalDir = normalize(pos + vec3(0.0001));
    vec3 lightDir = normalize(vec3(-0.68, 0.65, 0.42));
    float diffuse = clamp(dot(normalDir, lightDir) * 0.5 + 0.5, 0.0, 1.0);
    float viewFresnel = pow(1.0 - abs(normalDir.z), 1.85);
    float rimLight = viewFresnel * smoothstep(0.15, 0.95, diffuse);

    // Subtle sparkle pulse
    float twinkle = 0.82 + 0.18 * sin(t * 2.2 + aSeed * 31.415);

    vLayer = aLayer;
    vRim = rimLight;
    vBrightness = clamp((0.12 + pow(diffuse, 1.7) * 0.72 + rimLight * 0.95) * twinkle, 0.05, 1.45);

    // Fade far back-side particles softly
    float frontFade = smoothstep(-1.05, 0.55, pos.z);
    vBrightness *= mix(0.28, 1.0, frontFade);

    gl_Position = vec4(projected, pos.z * 0.2, 1.0);
    gl_PointSize = (aSize * uPixelRatio) * (2.6 / zDepth);
  }
`;

const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;

  varying float vBrightness;
  varying float vLayer;
  varying float vRim;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Sharp glowing star-dust falloff
    float alpha = smoothstep(0.5, 0.05, d);
    alpha = pow(alpha, 1.65);

    // Orange spectrum: deep ember -> vibrant #ff6a16 -> warm amber/cream highlight
    vec3 deepEmber = vec3(0.72, 0.18, 0.02);
    vec3 vibrantOrange = vec3(1.0, 0.415, 0.086);
    vec3 warmGold = vec3(1.0, 0.84, 0.56);

    vec3 color = mix(deepEmber, vibrantOrange, clamp(vBrightness, 0.0, 1.0));
    color = mix(color, warmGold, clamp(vRim * 0.85 + (vBrightness - 0.85), 0.0, 1.0));

    // Slightly softer alpha for outer halo dust
    float layerAlpha = vLayer > 0.85 ? 0.52 : 0.92;
    gl_FragColor = vec4(color * vBrightness, alpha * layerAlpha * clamp(vBrightness, 0.12, 1.0));
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function buildParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const seeds = new Float32Array(count);
  const layers = new Float32Array(count);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const shellCount = Math.floor(count * 0.62);
  const bandCount = Math.floor(count * 0.28);

  for (let i = 0; i < count; i++) {
    const seed = ((i * 2654435761) >>> 0) / 4294967296;
    const seed2 = (((i + 17) * 2246822519) >>> 0) / 4294967296;
    const seed3 = (((i + 53) * 3266489917) >>> 0) / 4294967296;
    seeds[i] = seed;

    if (i < shellCount) {
      // Layer 0: Crisp Fibonacci sphere shell
      const t = (i + 0.5) / shellCount;
      const y = 1 - 2 * t;
      const rSlice = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i + (seed2 - 0.5) * 0.08;
      const radius = 0.88 + (seed3 - 0.5) * 0.045;

      positions[i * 3] = Math.cos(theta) * rSlice * radius;
      positions[i * 3 + 1] = y * radius;
      positions[i * 3 + 2] = Math.sin(theta) * rSlice * radius;
      sizes[i] = 1.45 + seed * 1.55;
      layers[i] = 0.15;
    } else if (i < shellCount + bandCount) {
      // Layer 1: Tilted equatorial nebula belt inside/across the orb
      const angle = seed * Math.PI * 2;
      const spreadY = (seed2 - 0.5) * 0.34;
      const radius = 0.68 + seed3 * 0.25;
      const rawX = Math.cos(angle) * radius;
      const rawZ = Math.sin(angle) * radius;
      // Tilt belt slightly (~18 deg)
      const tilt = 0.31;
      positions[i * 3] = rawX;
      positions[i * 3 + 1] = spreadY * Math.cos(tilt) - rawZ * Math.sin(tilt);
      positions[i * 3 + 2] = spreadY * Math.sin(tilt) + rawZ * Math.cos(tilt);
      sizes[i] = 1.55 + seed2 * 1.9;
      layers[i] = 0.55;
    } else {
      // Layer 2: Sparse outer halo dust
      const u = seed * 2 - 1;
      const phi = seed2 * Math.PI * 2;
      const rSlice = Math.sqrt(Math.max(0, 1 - u * u));
      const radius = 0.96 + seed3 * 0.32;

      positions[i * 3] = Math.cos(phi) * rSlice * radius;
      positions[i * 3 + 1] = u * radius;
      positions[i * 3 + 2] = Math.sin(phi) * rSlice * radius;
      sizes[i] = 1.05 + seed * 1.25;
      layers[i] = 0.95;
    }
  }

  return { positions, sizes, seeds, layers };
}

export const ParticleOrb3D: React.FC<ParticleOrb3DProps> = ({
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: 0, targetActive: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.targetX = Math.max(-1.2, Math.min(1.2, nx));
      pointer.targetY = Math.max(-1.2, Math.min(1.2, ny));
      pointer.targetActive = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetActive = 0;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });

    let rafId = 0;
    let active = true;
    let cleanupRenderer = () => {};

    const particleCount = window.innerWidth < 768 ? 3600 : 7200;
    const data = buildParticles(particleCount);

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);

      if (vs && fs) {
        const program = gl.createProgram();
        if (program) {
          gl.attachShader(program, vs);
          gl.attachShader(program, fs);
          gl.linkProgram(program);

          if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.useProgram(program);

            const createBuffer = (
              arr: Float32Array,
              attrName: string,
              size: number
            ) => {
              const buf = gl.createBuffer();
              gl.bindBuffer(gl.ARRAY_BUFFER, buf);
              gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
              const loc = gl.getAttribLocation(program, attrName);
              if (loc !== -1) {
                gl.enableVertexAttribArray(loc);
                gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
              }
              return buf;
            };

            const bPos = createBuffer(data.positions, "aPosition", 3);
            const bSize = createBuffer(data.sizes, "aSize", 1);
            const bSeed = createBuffer(data.seeds, "aSeed", 1);
            const bLayer = createBuffer(data.layers, "aLayer", 1);

            const uTime = gl.getUniformLocation(program, "uTime");
            const uPointer = gl.getUniformLocation(program, "uPointer");
            const uPointerActive = gl.getUniformLocation(program, "uPointerActive");
            const uPixelRatio = gl.getUniformLocation(program, "uPixelRatio");
            const uReducedMotion = gl.getUniformLocation(program, "uReducedMotion");

            gl.enable(gl.BLEND);
            gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
            gl.clearColor(0, 0, 0, 0);

            let dpr = 1;
            const resize = () => {
              const rect = container.getBoundingClientRect();
              if (!rect.width || !rect.height) return;
              const side = Math.min(rect.width, rect.height);
              dpr = Math.min(window.devicePixelRatio || 1, 2);
              canvas.width = Math.round(side * dpr);
              canvas.height = Math.round(side * dpr);
              gl.viewport(0, 0, canvas.width, canvas.height);
            };

            resize();
            const ro = new ResizeObserver(resize);
            ro.observe(container);

            const start = performance.now();
            const render = (now: number) => {
              if (!active) return;
              pointer.x += (pointer.targetX - pointer.x) * 0.06;
              pointer.y += (pointer.targetY - pointer.y) * 0.06;
              pointer.active += (pointer.targetActive - pointer.active) * 0.05;

              gl.clear(gl.COLOR_BUFFER_BIT);
              gl.uniform1f(uTime, (now - start) * 0.001);
              gl.uniform2f(uPointer, pointer.x, pointer.y);
              gl.uniform1f(uPointerActive, pointer.active);
              gl.uniform1f(uPixelRatio, dpr);
              gl.uniform1f(uReducedMotion, reducedMotion ? 1.0 : 0.0);
              gl.drawArrays(gl.POINTS, 0, particleCount);

              rafId = requestAnimationFrame(render);
            };

            rafId = requestAnimationFrame(render);

            cleanupRenderer = () => {
              ro.disconnect();
              gl.deleteBuffer(bPos);
              gl.deleteBuffer(bSize);
              gl.deleteBuffer(bSeed);
              gl.deleteBuffer(bLayer);
              gl.deleteProgram(program);
              gl.deleteShader(vs);
              gl.deleteShader(fs);
            };

            return () => {
              active = false;
              cancelAnimationFrame(rafId);
              cleanupRenderer();
              motionQuery.removeEventListener("change", handleMotionChange);
              window.removeEventListener("pointermove", handlePointerMove);
              document.removeEventListener("pointerleave", handlePointerLeave);
            };
          }
        }
      }
    }

    // Lightweight Canvas 2D fallback if WebGL is unavailable
    const ctx2d = canvas.getContext("2d");
    if (ctx2d) {
      let side = 400;
      let dpr = 1;
      const resize2d = () => {
        const rect = container.getBoundingClientRect();
        side = Math.max(200, Math.min(rect.width, rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(side * dpr);
        canvas.height = Math.round(side * dpr);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize2d();
      const ro2d = new ResizeObserver(resize2d);
      ro2d.observe(container);

      const start = performance.now();
      const fallbackCount = Math.min(1800, particleCount);
      const render2d = (now: number) => {
        if (!active) return;
        const t = reducedMotion ? 0 : (now - start) * 0.00024;
        const cosY = Math.cos(t);
        const sinY = Math.sin(t);

        ctx2d.clearRect(0, 0, side, side);
        ctx2d.globalCompositeOperation = "lighter";

        for (let i = 0; i < fallbackCount; i++) {
          const px = data.positions[i * 3];
          const py = data.positions[i * 3 + 1];
          const pz = data.positions[i * 3 + 2];
          const rx = px * cosY + pz * sinY;
          const rz = -px * sinY + pz * cosY;
          const depth = 2.8 - rz;
          const sx = side * 0.5 + (rx / depth) * side * 0.85;
          const sy = side * 0.5 - (py / depth) * side * 0.85;
          const alpha = Math.max(0.08, Math.min(0.85, (rz + 1) * 0.42));

          ctx2d.fillStyle = `rgba(255, 106, 22, ${alpha})`;
          ctx2d.fillRect(sx, sy, 1.6, 1.6);
        }

        rafId = requestAnimationFrame(render2d);
      };
      rafId = requestAnimationFrame(render2d);
      cleanupRenderer = () => ro2d.disconnect();
    }

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      cleanupRenderer();
      motionQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
      className={`pointer-events-none flex items-center justify-center ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full max-w-full max-h-full aspect-square"
      />
    </motion.div>
  );
};

export default ParticleOrb3D;
