"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/**
 * 1. Hero Kinetic Letter Split Reveal
 * Staggers individual characters with 3D perspective and butter-smooth spring
 */
export const HeroTitleKinetic: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "span";
}> = ({ text, className = "", delay = 0.1, as: Component = "h2" }) => {
  const ref = useRef<any>(null);
  const isInView = useInView(ref, { once: true });
  const letters = Array.from(text);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const letterVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      rotateX: -60,
      filter: "blur(4px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <Component className={className} style={{ display: "inline-block" }}>
      <motion.span
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ display: "inline-flex", perspective: 600, flexWrap: "wrap" }}
      >
        {letters.map((char, index) => (
          <span
            key={index}
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "bottom",
            }}
          >
            <motion.span
              variants={letterVariants}
              style={{
                display: "inline-block",
                transformOrigin: "bottom center",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Component>
  );
};

/**
 * 2. Futuristic AI Terminal Scramble / Decryptor Effect
 * Cycles through hacker/cyber characters before settling on the target text.
 * Re-scrambles on hover for high-tech interactivity!
 */
export const TextAiScramble: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  as?: "h1" | "h2" | "h3" | "span";
  glow?: boolean;
}> = ({
  text,
  className = "",
  delay = 200,
  duration = 1000,
  as: Component = "span",
  glow = false,
}) => {
  const ref = useRef<any>(null);
  const isInView = useInView(ref, { once: true });
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#@&%✦⚡<>[]";

  const triggerScramble = (overrideDuration = duration) => {
    setIsScrambling(true);
    const startTime = Date.now();
    const length = text.length;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / overrideDuration, 1);
      const revealedCount = Math.floor(progress * length);

      let result = "";
      for (let i = 0; i < length; i++) {
        if (text[i] === " ") {
          result += " ";
        } else if (i < revealedCount) {
          result += text[i];
        } else {
          result += chars[Math.floor(Math.random() * chars.length)];
        }
      }

      setDisplayText(result);

      if (progress >= 1) {
        clearInterval(interval);
        setDisplayText(text);
        setIsScrambling(false);
      }
    }, 35);
  };

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => {
      triggerScramble(duration);
    }, delay);

    return () => clearTimeout(timer);
  }, [isInView, text, delay, duration]);

  return (
    <Component
      ref={ref}
      className={`${className} ${glow ? "text-ai-glow" : ""}`}
      onMouseEnter={() => {
        if (!isScrambling) triggerScramble(600);
      }}
      style={{
        cursor: "default",
        display: "inline-block",
        transition: "text-shadow 0.3s ease",
      }}
      title="Interactive AI Decryption"
    >
      {displayText}
    </Component>
  );
};

/**
 * 3. Dynamic Word Rotator (Morphing Capability Badges)
 * Rotates through key specializations with 3D kinetic flip
 */
export const TextWordFlipper: React.FC<{
  words: string[];
  interval?: number;
  className?: string;
  prefix?: string;
}> = ({
  words,
  interval = 3000,
  className = "",
  prefix = "Specialized in: ",
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);
    return () => clearInterval(timer);
  }, [words.length, interval]);

  return (
    <div
      className={`d-inline-flex align-items-center gap-2 py-1 px-3 rounded-pill bg-white/5 border border-white/10 ${className}`}
      style={{
        backdropFilter: "blur(8px)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      }}
    >
      <span className="text-white/60 text-xs font-mono tracking-wider text-uppercase">
        {prefix}
      </span>
      <div
        style={{
          display: "inline-block",
          overflow: "hidden",
          height: "24px",
          verticalAlign: "middle",
          perspective: 400,
        }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 18, rotateX: -60 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -18, rotateX: 60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            style={{
              display: "inline-block",
              color: "#ff6a16",
              fontWeight: 600,
              fontSize: "13px",
              fontFamily: "var(--font-cabinet)",
              letterSpacing: "0.5px",
            }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};

/**
 * 4. Word-by-Word Slide & Reveal Animation
 * Replicates high-end agency SplitText slide effect with butter-smooth Framer Motion springs
 */
export const TextSlideWords: React.FC<{
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "h4" | "h6" | "p" | "span";
  highlightWord?: string;
  highlightClass?: string;
}> = ({
  text,
  className = "",
  delay = 0,
  as: Component = "span",
  highlightWord,
  highlightClass = "text-theme",
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });

  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 45,
      rotateX: -25,
      filter: "blur(2px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <Component className={className} ref={ref}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        style={{ display: "inline-block", perspective: 600 }}
      >
        {words.map((word, idx) => {
          const isHighlighted =
            highlightWord &&
            word.toLowerCase().includes(highlightWord.toLowerCase());
          return (
            <span
              key={idx}
              style={{
                display: "inline-block",
                overflow: "hidden",
                marginRight: "0.26em",
                verticalAlign: "top",
              }}
            >
              <motion.span
                variants={wordVariants}
                style={{ display: "inline-block" }}
                className={isHighlighted ? highlightClass : ""}
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </motion.span>
    </Component>
  );
};

/**
 * 5. 3D Perspective Kinetic Flip for Big Section Headers
 */
export const TextRotate3D: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <div ref={ref} style={{ perspective: 800 }} className={className}>
      <motion.div
        initial={{ opacity: 0, rotateX: -65, y: 50 }}
        animate={
          isInView
            ? { opacity: 1, rotateX: 0, y: 0 }
            : { opacity: 0, rotateX: -65, y: 50 }
        }
        transition={{
          duration: 0.9,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{ transformOrigin: "top center -40px" }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * 6. Animated Subtitle with Pulsing Sonar Signal Indicator
 */
export const SubtitleAnimated: React.FC<{
  text: string;
  className?: string;
  dotColor?: string;
}> = ({ text, className = "sub-title", dotColor = "#ff6a16" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <h6
      ref={ref}
      className={`${className} d-inline-flex align-items-center gap-2`}
      style={{ position: "relative" }}
    >
      <span
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: "12px",
          height: "12px",
        }}
      >
        {/* Radar ping ring */}
        <motion.span
          animate={{ scale: [1, 2.2, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          style={{
            position: "absolute",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: dotColor,
            opacity: 0.5,
          }}
        />
        {/* Core glowing dot */}
        <span
          style={{
            position: "relative",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            backgroundColor: dotColor,
            boxShadow: `0 0 12px ${dotColor}`,
          }}
        />
      </span>
      <motion.span
        initial={{ opacity: 0, x: -14, letterSpacing: "1px" }}
        animate={
          isInView
            ? { opacity: 1, x: 0, letterSpacing: "0px" }
            : { opacity: 0, x: -14 }
        }
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      >
        {text}
      </motion.span>
    </h6>
  );
};

/**
 * 7. Animated Metric Counter
 * Counts smoothly from 0 to target number when visible
 */
export const AnimatedCounter: React.FC<{
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}> = ({ target, suffix = "", duration = 1.6, className = "" }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const stepTime = Math.abs(Math.floor((duration * 1000) / (end || 1)));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      }
    }, Math.max(stepTime, 25));

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix}
    </span>
  );
};

// Aliases for backwards compatibility
export const TextScramble = TextAiScramble;
