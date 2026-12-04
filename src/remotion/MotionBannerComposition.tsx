import React from "react";
import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export interface MotionBannerProps {
  headlineText?: string;
  subText?: string;
  accentColor?: string;
  tickerItems?: string[];
}

export const MotionBannerComposition: React.FC<MotionBannerProps> = ({
  headlineText = "M. NUR RIFQI BAHARIS",
  subText = "Full Stack Web Architecture & Enterprise Network Infrastructure",
  accentColor = "#ff6a16",
  tickerItems = [
    "MUHAMMAD NUR RIFQI BAHARIS",
    "FULL STACK ARCHITECTURE",
    "ENTERPRISE NETWORK INFRASTRUCTURE",
    "NEXT.JS 14 APP ROUTER",
    "MIKROTIK & CISCO ROUTING",
    "COMPUTER LAB ADMINISTRATION",
    "SERVER HARDWARE & LINUX",
    "REST API & DATABASE OPTIMIZATION",
  ],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance springs
  const badgeSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const headlineSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 14, stiffness: 85 },
  });

  const subtextSpring = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 90 },
  });

  const nodesSpring = spring({
    frame: frame - 24,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  // Dynamic animations
  const ambientPulse = Math.sin((frame / fps) * 2 * Math.PI * 0.4) * 4;
  const glowIntensity = interpolate(
    Math.sin((frame / fps) * 2 * Math.PI * 0.6),
    [-1, 1],
    [15, 45]
  );
  const letterSpacing = interpolate(
    Math.sin((frame / fps) * 2 * Math.PI * 0.3),
    [-1, 1],
    [1.5, 4]
  );

  // Kinetic ticker progression
  const tickerOffset = (frame * 3.8) % 1100;

  // Orbiting rings & radar rotation
  const radarRotation = (frame * 1.2) % 360;
  const ring1Rotation = (frame * 0.4) % 360;
  const ring2Rotation = (-frame * 0.25) % 360;

  // Network Packet Stream Interpolations (Moving along network routes)
  // Route 1: Client (120, 110) -> Core Server (400, 240)
  const p1Prog = ((frame * 2.2) % 100) / 100;
  const p1X = interpolate(p1Prog, [0, 1], [120, 400]);
  const p1Y = interpolate(p1Prog, [0, 1], [110, 240]);

  // Route 2: Core Server (400, 240) -> Router/Gateway (680, 110)
  const p2Prog = (((frame + 45) * 2.5) % 100) / 100;
  const p2X = interpolate(p2Prog, [0, 1], [400, 680]);
  const p2Y = interpolate(p2Prog, [0, 1], [240, 110]);

  // Route 3: Core Server (400, 240) -> Database Cluster (680, 370)
  const p3Prog = (((frame + 20) * 2.8) % 100) / 100;
  const p3X = interpolate(p3Prog, [0, 1], [400, 680]);
  const p3Y = interpolate(p3Prog, [0, 1], [240, 370]);

  // Route 4: Lab Infra (120, 370) -> Core Server (400, 240)
  const p4Prog = (((frame + 70) * 2.0) % 100) / 100;
  const p4X = interpolate(p4Prog, [0, 1], [120, 400]);
  const p4Y = interpolate(p4Prog, [0, 1], [370, 240]);

  // Network floating node telemetry pulses
  const pulseScale = interpolate(Math.sin((frame / fps) * 2 * Math.PI * 1.2), [-1, 1], [0.95, 1.05]);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#07070a",
        backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255, 106, 22, 0.16) 0%, rgba(7, 7, 10, 0.98) 75%)`,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
        color: "#ffffff",
      }}
    >
      {/* 1. Animated Network Matrix Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          transform: `translateY(${(frame * 0.4) % 44}px)`,
          opacity: 0.85,
        }}
      />

      {/* 2. Central Core Energy Halo */}
      <div
        style={{
          position: "absolute",
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accentColor} 0%, rgba(255, 106, 22, 0) 70%)`,
          filter: `blur(${glowIntensity}px)`,
          opacity: 0.35,
          transform: `translate(${ambientPulse * 0.5}px, ${-ambientPulse}px)`,
          pointerEvents: "none",
        }}
      />

      {/* 3. High-Tech Network Topology Paths (SVG) */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
      >
        <defs>
          <linearGradient id="netOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6a16" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00e5ff" stopOpacity="0.4" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Network Trunk Connection Lines */}
        <line x1="120" y1="110" x2="400" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="400" y1="240" x2="680" y2="110" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="400" y1="240" x2="680" y2="370" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1="120" y1="370" x2="400" y2="240" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" strokeDasharray="5 5" />

        {/* Outer Orbit Network Radar */}
        <circle cx="400" cy="240" r="180" fill="none" stroke="rgba(255, 106, 22, 0.15)" strokeWidth="1" strokeDasharray="8 8" />
        <circle cx="400" cy="240" r="230" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />

        {/* Traveling Data Packets (Glowing Orange & Cyan Pulses) */}
        <circle cx={p1X} cy={p1Y} r="4" fill="#ff6a16" filter="url(#glow)" />
        <circle cx={p2X} cy={p2Y} r="4.5" fill="#00e5ff" filter="url(#glow)" />
        <circle cx={p3X} cy={p3Y} r="4" fill="#ff6a16" filter="url(#glow)" />
        <circle cx={p4X} cy={p4Y} r="4" fill="#10b981" filter="url(#glow)" />
      </svg>

      {/* 4. Peripheral Interactive Network Topology Nodes */}
      {/* Node A: Client Layer (Top Left) */}
      <div
        style={{
          position: "absolute",
          left: 50,
          top: 85,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(14, 14, 18, 0.85)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          padding: "5px 12px",
          borderRadius: "10px",
          backdropFilter: "blur(6px)",
          transform: `scale(${nodesSpring})`,
          opacity: nodesSpring,
        }}
      >
        <div style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#38bdf8", boxShadow: "0 0 8px #38bdf8" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#38bdf8", fontWeight: 700 }}>NODE 01: CLIENT WEB</span>
          <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.5)" }}>Next.js / React UI</span>
        </div>
      </div>

      {/* Node B: Router & Gateway (Top Right) */}
      <div
        style={{
          position: "absolute",
          right: 50,
          top: 85,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(14, 14, 18, 0.85)",
          border: "1px solid rgba(255, 106, 22, 0.3)",
          padding: "5px 12px",
          borderRadius: "10px",
          backdropFilter: "blur(6px)",
          transform: `scale(${nodesSpring})`,
          opacity: nodesSpring,
        }}
      >
        <div style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: accentColor, boxShadow: `0 0 8px ${accentColor}` }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "9px", fontFamily: "monospace", color: accentColor, fontWeight: 700 }}>GATEWAY: MIKROTIK/CISCO</span>
          <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.5)" }}>VLAN / Routing / Firewall</span>
        </div>
      </div>

      {/* Node C: Computer Lab Infra (Bottom Left) */}
      <div
        style={{
          position: "absolute",
          left: 50,
          bottom: 60,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(14, 14, 18, 0.85)",
          border: "1px solid rgba(16, 185, 129, 0.3)",
          padding: "5px 12px",
          borderRadius: "10px",
          backdropFilter: "blur(6px)",
          transform: `scale(${nodesSpring})`,
          opacity: nodesSpring,
        }}
      >
        <div style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#10b981", boxShadow: "0 0 8px #10b981" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#10b981", fontWeight: 700 }}>NODE 03: LAB INFRA</span>
          <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.5)" }}>Server &amp; Hardware Admin</span>
        </div>
      </div>

      {/* Node D: Database & Cloud Services (Bottom Right) */}
      <div
        style={{
          position: "absolute",
          right: 50,
          bottom: 60,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "rgba(14, 14, 18, 0.85)",
          border: "1px solid rgba(168, 85, 247, 0.3)",
          padding: "5px 12px",
          borderRadius: "10px",
          backdropFilter: "blur(6px)",
          transform: `scale(${nodesSpring})`,
          opacity: nodesSpring,
        }}
      >
        <div style={{ width: "7px", height: "7px", borderRadius: "50%", backgroundColor: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: "9px", fontFamily: "monospace", color: "#a855f7", fontWeight: 700 }}>NODE 04: DB &amp; CLOUD</span>
          <span style={{ fontSize: "8px", color: "rgba(255,255,255,0.5)" }}>PostgreSQL / Redis / REST</span>
        </div>
      </div>

      {/* 5. Top Cyber Terminal Header */}
      <div
        style={{
          position: "absolute",
          top: 18,
          left: 24,
          right: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "between",
          fontSize: "10px",
          fontFamily: "monospace",
          color: "rgba(255, 255, 255, 0.55)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingBottom: "8px",
          zIndex: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", color: "#10b981", fontWeight: 700 }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#10b981", animation: "pulse 1s infinite" }}></span>
            NET_STATUS: OPERATIONAL
          </span>
          <span>|</span>
          <span>UPTIME: 99.8%</span>
        </div>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "12px" }}>
          <span>LATENCY: 12ms</span>
          <span>|</span>
          <span style={{ color: accentColor, fontWeight: 700 }}>SPEED: 10 Gbps</span>
        </div>
      </div>

      {/* 6. Main Kinetic Centerpiece */}
      <div
        style={{
          position: "relative",
          zIndex: 15,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "10px 20px",
          transform: `translateY(${ambientPulse}px)`,
        }}
      >
        {/* Core Architecture Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "rgba(255, 106, 22, 0.12)",
            border: `1px solid ${accentColor}`,
            padding: "5px 16px",
            borderRadius: "30px",
            marginBottom: "12px",
            boxShadow: `0 0 20px rgba(255, 106, 22, 0.25)`,
            transform: `scale(${badgeSpring})`,
            opacity: badgeSpring,
          }}
        >
          <div
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              backgroundColor: accentColor,
              boxShadow: `0 0 8px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: `${letterSpacing}px`,
              textTransform: "uppercase",
              color: "#ffffff",
              fontFamily: "monospace",
            }}
          >
            FULL STACK &amp; NETWORK ARCHITECTURE
          </span>
        </div>

        {/* Prominent Name Header */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "8px",
            transform: `scale(${headlineSpring})`,
            opacity: headlineSpring,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: headlineText.length > 22 ? "28px" : headlineText.length > 15 ? "34px" : "42px",
              fontWeight: 900,
              letterSpacing: "-0.8px",
              lineHeight: 1.15,
              textTransform: "uppercase",
              background: "linear-gradient(180deg, #ffffff 45%, rgba(255, 255, 255, 0.7) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textShadow: "0 0 30px rgba(255, 255, 255, 0.2)",
            }}
          >
            {headlineText}
          </h1>

          <span
            style={{
              fontSize: "12px",
              color: accentColor,
              fontWeight: 700,
              fontFamily: "monospace",
              letterSpacing: "1px",
              marginTop: "4px",
              textTransform: "uppercase",
            }}
          >
            IT System Specialist • Creative Developer
          </span>
        </div>

        {/* Dynamic Subtitle Description */}
        <p
          style={{
            margin: "0 0 16px 0",
            fontSize: "13px",
            maxWidth: "520px",
            color: "rgba(255, 255, 255, 0.75)",
            lineHeight: 1.5,
            transform: `scale(${subtextSpring})`,
            opacity: subtextSpring,
          }}
        >
          {subText}
        </p>

        {/* Three Architectural Badges (Client • Microservices • Lab Infra) */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "8px",
            marginBottom: "8px",
            transform: `scale(${nodesSpring})`,
            opacity: nodesSpring,
          }}
        >
          <span
            style={{
              fontSize: "10px",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              padding: "4px 10px",
              borderRadius: "8px",
              color: "rgba(255, 255, 255, 0.85)",
              fontFamily: "monospace",
            }}
          >
            🌐 Next.js &amp; TypeScript
          </span>
          <span
            style={{
              fontSize: "10px",
              backgroundColor: "rgba(255, 106, 22, 0.1)",
              border: "1px solid rgba(255, 106, 22, 0.3)",
              padding: "4px 10px",
              borderRadius: "8px",
              color: accentColor,
              fontFamily: "monospace",
              fontWeight: 700,
            }}
          >
            ⚡ MikroTik &amp; Cisco Routing
          </span>
          <span
            style={{
              fontSize: "10px",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              padding: "4px 10px",
              borderRadius: "8px",
              color: "rgba(255, 255, 255, 0.85)",
              fontFamily: "monospace",
            }}
          >
            🛡️ Server Lab Admin
          </span>
        </div>
      </div>

      {/* 7. Bottom Kinetic Streamer Tape */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "34px",
          backgroundColor: "rgba(255, 106, 22, 0.14)",
          borderTop: `1px solid ${accentColor}`,
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          whiteSpace: "nowrap",
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "35px",
            transform: `translateX(-${tickerOffset}px)`,
            fontSize: "10.5px",
            fontWeight: 800,
            letterSpacing: "2px",
            color: "#ffffff",
            fontFamily: "monospace",
          }}
        >
          {[...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span>{item}</span>
              <span style={{ color: accentColor }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
