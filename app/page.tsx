"use client";

import React, { useEffect, useRef, useState } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
});

const WEDDING_DATA = {
  groom: {
    first: "Samuel",
    last: "Sunuwar",
    full: "Samuel Sunuwar",
  },
  bride: {
    first: "Deepa",
    last: "Bucha Magar",
    full: "Deepa Bucha Magar",
  },
  monogram: "S & D",
  weddingDate: "25th Mangsir",
  weddingStartTime: "After 1:00 PM",
  // 25th Mangsir 2083 BS corresponds to December 11, 2026 at 1:00 PM Nepal Standard Time (+05:45)
  weddingTargetISO: "2026-12-11T13:00:00+05:45",
  homePartyDate: "26th Mangsir",
  locationCity: "Thecho, Lalitpur",
  venueTitle: "The Wedding & Home Celebration",
  venueAddress: "Thecho, Lalitpur, Kathmandu Valley, Nepal",
  googleMapsUrl: "https://maps.google.com/?q=27.621937,85.325038",
  blessingLine:
    "With joyful hearts and the blessings of our parents and elders, we invite you to grace the sacred union of our lives, commencing after 1:00 PM.",
  celebrations: [
    {
      index: "01",
      tag: "Sacred Union • After 1:00 PM",
      date: "25th Mangsir",
      title: "The Wedding Ceremony",
      subtitle: "Starts After 1:00 PM • Traditional Vows & Blessings",
      description:
        "Join us after 1:00 PM as two families unite in sacred tradition, surrounded by marigold garlands, ancestral blessings, and timeless rituals.",
    },
    {
      index: "02",
      tag: "Warm Gathering",
      date: "26th Mangsir",
      title: "The Home Party",
      subtitle: "Evening Feast, Music & Celebration",
      description:
        "An intimate celebration at home filled with laughter, warm hospitality, festive dining, and cherished moments together.",
    },
  ],
};

// Deterministic petal coordinates for 60fps GPU-accelerated drift without hydration mismatch
const FLOATING_PETALS = [
  {
    id: 1,
    left: "6%",
    size: 15,
    duration: 15,
    delay: 0,
    driftX: 36,
    rotateEnd: 320,
    color: "#C87D6B",
  },
  {
    id: 2,
    left: "19%",
    size: 12,
    duration: 19,
    delay: 2.5,
    driftX: -28,
    rotateEnd: -280,
    color: "#D9A760",
  },
  {
    id: 3,
    left: "33%",
    size: 16,
    duration: 17,
    delay: 5,
    driftX: 42,
    rotateEnd: 390,
    color: "#B85D52",
  },
  {
    id: 4,
    left: "49%",
    size: 13,
    duration: 21,
    delay: 1.5,
    driftX: -36,
    rotateEnd: 260,
    color: "#DFB168",
  },
  {
    id: 5,
    left: "65%",
    size: 15,
    duration: 16,
    delay: 4,
    driftX: 32,
    rotateEnd: -340,
    color: "#C87D6B",
  },
  {
    id: 6,
    left: "79%",
    size: 13,
    duration: 20,
    delay: 6.5,
    driftX: -40,
    rotateEnd: 310,
    color: "#A84842",
  },
  {
    id: 7,
    left: "91%",
    size: 15,
    duration: 18,
    delay: 3,
    driftX: -26,
    rotateEnd: -290,
    color: "#D9A760",
  },
];

function GlowingGoldenRing({ isOpening }: { isOpening: boolean }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.68, y: 24 }}
      animate={
        isOpening
          ? {
              opacity: [0, 1, 1, 0],
              scale: [0.7, 1.06, 1.18, 1.3],
              y: [24, -18, -36, -54],
              rotateY: [0, 24, -18, 0],
            }
          : {
              opacity: 0,
              scale: 0.68,
              y: 24,
            }
      }
      transition={{
        duration: 2.0,
        times: [0, 0.25, 0.78, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformStyle: "preserve-3d" }}
      className="pointer-events-none relative flex items-center justify-center"
    >
      {/* Outer Radiant Golden Aura */}
      <motion.div
        animate={
          isOpening
            ? {
                scale: [0.85, 1.4, 1.75],
                opacity: [0, 0.9, 0],
              }
            : { opacity: 0 }
        }
        transition={{ duration: 1.9, ease: "easeOut" }}
        className="absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(236,194,110,0.72)_0%,rgba(198,146,66,0.28)_45%,transparent_72%)] blur-xl sm:h-72 sm:w-72"
      />

      {/* Secondary Expanding Halo Ring */}
      <motion.div
        animate={
          isOpening
            ? {
                scale: [0.8, 1.5, 1.95],
                opacity: [0, 0.75, 0],
              }
            : { opacity: 0 }
        }
        transition={{ duration: 1.85, ease: [0.22, 1, 0.36, 1] }}
        className="absolute h-44 w-44 rounded-full border border-[#E6BE73]/85 shadow-[0_0_36px_rgba(230,190,115,0.8)] sm:h-52 sm:w-52"
      />

      {/* Floating Luminous Golden Wedding Ring SVG */}
      <svg
        viewBox="0 0 220 220"
        fill="none"
        className="relative h-48 w-48 drop-shadow-[0_0_28px_rgba(229,184,105,0.95)] sm:h-60 sm:w-60"
      >
        <defs>
          <linearGradient
            id="goldBandMain"
            x1="25"
            y1="25"
            x2="195"
            y2="195"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFF5D6" />
            <stop offset="28%" stopColor="#E6BD6E" />
            <stop offset="55%" stopColor="#B68536" />
            <stop offset="80%" stopColor="#F5D78E" />
            <stop offset="100%" stopColor="#9C6E25" />
          </linearGradient>
          <linearGradient
            id="goldBandInner"
            x1="190"
            y1="35"
            x2="35"
            y2="185"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9E7027" />
            <stop offset="45%" stopColor="#F7DC99" />
            <stop offset="100%" stopColor="#B88738" />
          </linearGradient>
          <radialGradient id="diamondGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="45%" stopColor="#FFE9B3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E6BD6E" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="110"
          cy="116"
          r="64"
          stroke="#F7DC99"
          strokeOpacity="0.45"
          strokeWidth="14"
        />
        <circle
          cx="110"
          cy="116"
          r="64"
          stroke="url(#goldBandMain)"
          strokeWidth="9"
        />
        <circle
          cx="110"
          cy="116"
          r="59.5"
          stroke="url(#goldBandInner)"
          strokeWidth="2"
        />
        <path
          d="M 64 74 A 64 64 0 0 1 154 72"
          stroke="#FFFDF7"
          strokeOpacity="0.85"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Crown Solitaire Setting */}
        <g transform="translate(110, 44)">
          <circle cx="0" cy="0" r="18" fill="url(#diamondGlow)" />
          <polygon
            points="0,-11 9,-3 5,7 -5,7 -9,-3"
            fill="#FFFDF8"
            stroke="#E6BD6E"
            strokeWidth="1.2"
          />
          <line
            x1="-9"
            y1="-3"
            x2="9"
            y2="-3"
            stroke="#E6BD6E"
            strokeWidth="0.9"
          />
          <line
            x1="0"
            y1="-11"
            x2="-5"
            y2="7"
            stroke="#E6BD6E"
            strokeWidth="0.75"
          />
          <line
            x1="0"
            y1="-11"
            x2="5"
            y2="7"
            stroke="#E6BD6E"
            strokeWidth="0.75"
          />
        </g>

        <circle cx="44" cy="96" r="2" fill="#FFF7E0" />
        <circle cx="176" cy="102" r="2.2" fill="#FFF7E0" />
        <circle cx="152" cy="172" r="1.8" fill="#FFE6A3" />
        <circle cx="68" cy="170" r="1.8" fill="#FFE6A3" />
      </svg>
    </motion.div>
  );
}

interface FullScreenEnvelopeOverlayProps {
  stage: "sealed" | "opening" | "opened";
  onOpen: () => void;
}

function FullScreenEnvelopeOverlay({
  stage,
  onOpen,
}: FullScreenEnvelopeOverlayProps) {
  const isOpening = stage === "opening";

  return (
    <AnimatePresence>
      {stage !== "opened" && (
        <motion.div
          key="fullscreen-wedding-envelope"
          role="button"
          tabIndex={0}
          aria-label="Open Samuel and Deepa full screen wedding envelope"
          onClick={() => {
            if (stage === "sealed") onOpen();
          }}
          onKeyDown={(e) => {
            if (stage === "sealed" && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onOpen();
            }
          }}
          initial={{ opacity: 1 }}
          animate={
            isOpening ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.85,
            delay: isOpening ? 1.45 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ perspective: 2200 }}
          className="fixed inset-0 z-[100] h-[100dvh] w-screen cursor-pointer overflow-hidden bg-[#EDE3D3] select-none"
        >
          {/* Envelope Inner Dark Velvet Liner (Revealed as top flap lifts) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,#433227_0%,#211813_78%)]"
          />

          {/* Subtle Silk Paper Grain Over Entire Envelope */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-40 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(#1C1714 0.8px, transparent 0.8px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* RISING INNER INVITATION LETTER CARD (Slides out of the envelope pocket) */}
          <motion.div
            initial={{ y: "18%", opacity: 0.92, scale: 0.94 }}
            animate={
              isOpening
                ? { y: "-16%", opacity: 1, scale: 1 }
                : { y: "18%", opacity: 0.92, scale: 0.94 }
            }
            transition={{
              duration: 1.25,
              delay: isOpening ? 0.35 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pointer-events-none absolute inset-x-5 top-[16%] bottom-[12%] z-10 mx-auto flex max-w-xl flex-col items-center justify-start border border-[#B08948]/55 bg-[#FAF6F0] px-6 pt-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:inset-x-10 sm:pt-14"
          >
            <div className="absolute inset-2.5 border border-[#B08948]/30 sm:inset-4" />
            <p className="text-[10px] tracking-[0.34em] text-[#9C3D38] uppercase sm:text-xs">
              Sacred Wedding Invitation
            </p>
            <h2
              className="mt-3 text-3xl font-light text-[#1C1714] sm:text-5xl"
              style={{ fontFamily: "var(--font-serif), serif" }}
            >
              {WEDDING_DATA.groom.first}{" "}
              <span className="text-[#9C3D38] italic">&amp;</span>{" "}
              {WEDDING_DATA.bride.first}
            </h2>
            <p className="mt-2 text-[11px] tracking-[0.26em] text-[#5C534B] uppercase sm:text-xs">
              {WEDDING_DATA.weddingDate} • {WEDDING_DATA.weddingStartTime}
            </p>
          </motion.div>

          {/* FULL-SCREEN LEFT & RIGHT ENVELOPE SIDE FLAPS */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          >
            <defs>
              <linearGradient
                id="leftFlapGrad"
                x1="0%"
                y1="50%"
                x2="100%"
                y2="50%"
              >
                <stop offset="0%" stopColor="#EFE5D5" />
                <stop offset="100%" stopColor="#E4D6C1" />
              </linearGradient>
              <linearGradient
                id="rightFlapGrad"
                x1="100%"
                y1="50%"
                x2="0%"
                y2="50%"
              >
                <stop offset="0%" stopColor="#EFE5D5" />
                <stop offset="100%" stopColor="#E2D3BD" />
              </linearGradient>
              <linearGradient
                id="bottomFlapGrad"
                x1="50%"
                y1="100%"
                x2="50%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#F6EFE4" />
                <stop offset="100%" stopColor="#E9DCC8" />
              </linearGradient>
            </defs>

            {/* Left Diagonal Pocket Wing */}
            <polygon
              points="0,0 52,53 0,100"
              fill="url(#leftFlapGrad)"
              stroke="#B08948"
              strokeOpacity="0.35"
              strokeWidth="0.22"
            />

            {/* Right Diagonal Pocket Wing */}
            <polygon
              points="100,0 48,53 100,100"
              fill="url(#rightFlapGrad)"
              stroke="#B08948"
              strokeOpacity="0.35"
              strokeWidth="0.22"
            />

            {/* Bottom Envelope Pocket Flap */}
            <polygon
              points="0,100 50,47 100,100"
              fill="url(#bottomFlapGrad)"
              stroke="#B08948"
              strokeOpacity="0.48"
              strokeWidth="0.28"
            />
          </svg>

          {/* Subtle Calligraphic Address & Date on Bottom Envelope Pocket */}
          <motion.div
            animate={isOpening ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex flex-col items-center px-6 text-center sm:bottom-11"
          >
            <p
              className="text-xl font-light tracking-[0.06em] text-[#2B231D] sm:text-2xl"
              style={{ fontFamily: "var(--font-serif), serif" }}
            >
              {WEDDING_DATA.groom.full} &amp; {WEDDING_DATA.bride.full}
            </p>
            <p className="mt-1.5 text-[10px] tracking-[0.28em] text-[#786A5C] uppercase sm:text-[11px]">
              {WEDDING_DATA.weddingDate} ({WEDDING_DATA.weddingStartTime})
              &bull; {WEDDING_DATA.homePartyDate}
            </p>
          </motion.div>

          {/* FULL-SCREEN TOP TRIANGULAR ENVELOPE FLAP (3D Hinged at Top Edge) */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{
              duration: 1.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "top center",
              transformStyle: "preserve-3d",
              zIndex: isOpening ? 5 : 30,
            }}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="h-full w-full drop-shadow-[0_14px_28px_rgba(28,23,20,0.22)]"
            >
              <defs>
                <linearGradient
                  id="topFlapGrad"
                  x1="50%"
                  y1="0%"
                  x2="50%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#F9F3E9" />
                  <stop offset="75%" stopColor="#EFE4D2" />
                  <stop offset="100%" stopColor="#E4D4BC" />
                </linearGradient>
              </defs>
              {/* Top Flap Triangle Reaching Center Seal */}
              <polygon
                points="0,0 100,0 50,54"
                fill="url(#topFlapGrad)"
                stroke="#B08948"
                strokeOpacity="0.55"
                strokeWidth="0.32"
              />
              {/* Inner Gold Foil Trim Line Along Top Flap */}
              <polyline
                points="3,0 50,51 97,0"
                fill="none"
                stroke="#B08948"
                strokeOpacity="0.4"
                strokeWidth="0.2"
              />
            </svg>
          </motion.div>

          {/* CENTER CRIMSON & GOLD WAX SEAL AT FLAP APEX */}
          <div className="pointer-events-none absolute inset-x-0 top-[54%] z-40 flex -translate-y-1/2 flex-col items-center">
            <motion.div
              animate={
                isOpening
                  ? { opacity: 0, scale: 0.6, rotate: 18 }
                  : { opacity: 1, scale: [1, 1.045, 1], rotate: 0 }
              }
              transition={
                isOpening
                  ? { duration: 0.35, ease: "easeOut" }
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="flex flex-col items-center"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#E6BE73]/85 bg-[radial-gradient(circle_at_30%_30%,#B64942_0%,#7A231F_100%)] shadow-[0_16px_38px_rgba(28,23,20,0.42),0_0_26px_rgba(212,168,90,0.5)] sm:h-28 sm:w-28">
                <div className="flex h-[82px] w-[82px] items-center justify-center rounded-full border border-[#F5D78E]/65 sm:h-24 sm:w-24">
                  <span
                    className="text-xl font-medium tracking-[0.2em] text-[#FFF7E6] sm:text-2xl"
                    style={{ fontFamily: "var(--font-serif), serif" }}
                  >
                    {WEDDING_DATA.monogram}
                  </span>
                </div>
              </div>

              <span className="mt-4 rounded-full border border-[#B08948]/50 bg-[#FAF6F0]/95 px-4 py-1.5 text-[10px] tracking-[0.26em] text-[#1C1714] uppercase shadow-md sm:text-[11px]">
                Tap to Open Envelope
              </span>
            </motion.div>
          </div>

          {/* FLOATING GLOWING GOLDEN RING (Rises & Glows on Envelope Open) */}
          <div className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center">
            <GlowingGoldenRing isOpening={isOpening} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Viscous ("sloppy" spring-lagged) mouse & touch reveal layer:
 * Moving the cursor smoothly sweeps an organic spring-damped lens across the main page,
 * revealing a hidden layer of gilded botanical filigree & romantic calligraphy beneath.
 */
function ViscousMouseRevealLayer() {
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Two-stage spring physics: an inner fluid cursor and a slower, viscous trailing reveal pool
  const leadX = useSpring(rawX, { stiffness: 140, damping: 22, mass: 0.6 });
  const leadY = useSpring(rawY, { stiffness: 140, damping: 22, mass: 0.6 });

  const sloppyX = useSpring(rawX, { stiffness: 65, damping: 16, mass: 1.1 });
  const sloppyY = useSpring(rawY, { stiffness: 65, damping: 16, mass: 1.1 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!hasInteracted) setHasInteracted(true);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        rawX.set(e.touches[0].clientX);
        rawY.set(e.touches[0].clientY);
        if (!hasInteracted) setHasInteracted(true);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [rawX, rawY, hasInteracted]);

  // Organic dual-lobe radial reveal mask that stretches lazily as the cursor moves
  const revealMask = useMotionTemplate`radial-gradient(195px circle at ${sloppyX}px ${sloppyY}px, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 45%, transparent 78%), radial-gradient(125px circle at ${leadX}px ${leadY}px, rgba(0,0,0,0.9) 0%, transparent 72%)`;

  // Warm golden ambient glow following the cursor
  const cursorLuminescence = useMotionTemplate`radial-gradient(260px circle at ${sloppyX}px ${sloppyY}px, rgba(212, 168, 90, 0.16), rgba(156, 61, 56, 0.06) 48%, transparent 75%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-15 overflow-hidden"
    >
      {/* Warm Golden Luminescence Pool */}
      <motion.div
        style={{
          background: cursorLuminescence,
          opacity: hasInteracted ? 1 : 0,
        }}
        className="absolute inset-0 transition-opacity duration-500"
      />

      {/* Hidden Gilded Botanical & Calligraphic Layer Revealed by the Viscous Mouse Lens */}
      <motion.div
        style={{
          WebkitMaskImage: revealMask,
          maskImage: revealMask,
          opacity: hasInteracted ? 1 : 0,
        }}
        className="absolute inset-0 transition-opacity duration-500"
      >
        <div
          className="h-full w-full opacity-45"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='260' height='260' viewBox='0 0 260 260' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23B08948' stroke-width='0.85'%3E%3Ccircle cx='130' cy='130' r='82' stroke-dasharray='3 5'/%3E%3Ccircle cx='130' cy='130' r='44'/%3E%3Cpath d='M130 24 C142 54, 142 78, 130 104 C118 78, 118 54, 130 24 Z'/%3E%3Cpath d='M130 236 C142 206, 142 182, 130 156 C118 182, 118 206, 130 236 Z'/%3E%3Cpath d='M24 130 C54 118, 78 118, 104 130 C78 142, 54 142, 24 130 Z'/%3E%3Cpath d='M236 130 C206 118, 182 118, 156 130 C182 142, 206 142, 236 130 Z'/%3E%3Ccircle cx='122' cy='130' r='11' stroke='%239C3D38'/%3E%3Ccircle cx='138' cy='130' r='11' stroke='%23B08948'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "260px 260px",
          }}
        />
      </motion.div>

      {/* Subtle Floating Liquid Ring Cursor Halo (Desktop Pointer) */}
      <motion.div
        style={{
          x: sloppyX,
          y: sloppyY,
          opacity: hasInteracted ? 0.65 : 0,
        }}
        className="hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#B08948]/45 shadow-[0_0_24px_rgba(176,137,72,0.28)] transition-opacity duration-300 md:block md:h-14 md:w-14"
      />
    </div>
  );
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isStarted: boolean;
}

function calculateTimeRemaining(targetISO: string): TimeRemaining {
  const targetMs = new Date(targetISO).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isStarted: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isStarted: false,
  };
}

/**
 * Fixed Bottom-Right Heirloom Pocket-Watch Countdown Widget
 * Stays pinned across the entire scroll journey on both mobile and desktop.
 */
function FixedWatchCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    const updateClock = () => {
      setTimeLeft(calculateTimeRemaining(WEDDING_DATA.weddingTargetISO));
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");
  const secondsProgress = timeLeft ? (timeLeft.seconds / 60) * 360 : 0;

  return (
    <motion.aside
      aria-label="Wedding Countdown Watch"
      initial={{ opacity: 0, scale: 0.85, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-3.5 bottom-3.5 z-40 select-none sm:right-6 sm:bottom-6"
    >
      <div className="relative flex flex-col items-center">
        {/* Pocket-Watch Bow Ring & Winding Crown at 12 O'Clock */}
        <div
          aria-hidden="true"
          className="mb-[-5px] flex flex-col items-center"
        >
          <div className="h-3 w-5 rounded-t-full border-2 border-[#B08948] bg-transparent sm:h-3.5 sm:w-6" />
          <div className="h-2 w-3 rounded-xs border border-[#8E6A30] bg-gradient-to-r from-[#D4AF6A] via-[#F4DCA4] to-[#9E7838]" />
        </div>

        {/* Circular Brushed-Gold Watch Case */}
        <div className="relative flex h-[126px] w-[126px] items-center justify-center rounded-full border-2 border-[#B08948] bg-gradient-to-br from-[#E6C580] via-[#B48A44] to-[#7D5B24] p-[5px] shadow-[0_16px_38px_rgba(28,23,20,0.34),0_0_20px_rgba(176,137,72,0.28)] sm:h-[152px] sm:w-[152px] sm:p-[6px]">
          {/* Inner Cream Silk Horological Dial */}
          <div className="relative flex h-full w-full flex-col items-center justify-center rounded-full border border-[#8E6A30]/60 bg-[radial-gradient(circle_at_35%_30%,#FFFDF9_0%,#F4ECE0_100%)] px-2 text-center shadow-[inset_0_2px_8px_rgba(28,23,20,0.14)]">
            {/* Horological Minute Track & Live Sweeping Seconds Ring */}
            <svg
              viewBox="0 0 120 120"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {/* 12 Hour Index Markers */}
              {Array.from({ length: 12 }).map((_, i) => (
                <line
                  key={i}
                  x1="60"
                  y1="5"
                  x2="60"
                  y2={i % 3 === 0 ? "10" : "8"}
                  stroke={i % 3 === 0 ? "#9C3D38" : "#B08948"}
                  strokeWidth={i % 3 === 0 ? "1.3" : "0.8"}
                  transform={`rotate(${i * 30} 60 60)`}
                />
              ))}

              {/* Sweeping Gold Seconds Hand Indicator */}
              <g transform={`rotate(${secondsProgress} 60 60)`}>
                <line
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="12"
                  stroke="#9C3D38"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
                <circle cx="60" cy="11" r="2" fill="#9C3D38" />
              </g>
            </svg>

            {/* Watch Dial Top Branding */}
            <span className="relative z-10 text-[7.5px] font-medium tracking-[0.2em] text-[#9C3D38] uppercase sm:text-[8.5px]">
              {WEDDING_DATA.weddingDate}
            </span>

            {/* Center Digital-Horological Readout */}
            {timeLeft === null ? (
              <span
                className="relative z-10 my-1 text-sm text-[#1C1714] sm:text-base"
                style={{ fontFamily: "var(--font-serif), serif" }}
              >
                1:00 PM
              </span>
            ) : timeLeft.isStarted ? (
              <div className="relative z-10 my-0.5 leading-tight">
                <p
                  className="text-sm font-medium text-[#9C3D38] italic sm:text-base"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  Celebration
                </p>
                <p className="text-[8px] tracking-[0.18em] text-[#1C1714] uppercase">
                  Underway
                </p>
              </div>
            ) : (
              <div className="relative z-10 my-0.5 flex flex-col items-center">
                <div
                  className="flex items-baseline gap-1 text-[15px] leading-none font-semibold tracking-tight text-[#1C1714] tabular-nums sm:text-[18px]"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  <span>
                    {pad(timeLeft.days)}
                    <span className="text-[8px] font-normal text-[#786A5C] uppercase sm:text-[9px]">
                      d
                    </span>
                  </span>
                  <span className="text-[#B08948]">:</span>
                  <span>
                    {pad(timeLeft.hours)}
                    <span className="text-[8px] font-normal text-[#786A5C] uppercase sm:text-[9px]">
                      h
                    </span>
                  </span>
                </div>

                <div
                  className="mt-1 flex items-baseline gap-1 text-[13px] leading-none font-medium tracking-tight text-[#3D352E] tabular-nums sm:text-[15px]"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  <span>
                    {pad(timeLeft.minutes)}
                    <span className="text-[8px] font-normal text-[#786A5C] uppercase sm:text-[9px]">
                      m
                    </span>
                  </span>
                  <span className="text-[#9C3D38]">:</span>
                  <span className="text-[#9C3D38]">
                    {pad(timeLeft.seconds)}
                    <span className="text-[8px] font-normal uppercase sm:text-[9px]">
                      s
                    </span>
                  </span>
                </div>
              </div>
            )}

            {/* Watch Dial Bottom Sub-Caption */}
            <span className="relative z-10 mt-0.5 text-[7px] tracking-[0.16em] text-[#5C534B] uppercase sm:text-[8px]">
              After 1:00 PM
            </span>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}

function FloatingPetalsLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLOATING_PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{
            y: -40,
            x: 0,
            opacity: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
          }}
          animate={{
            y: ["0vh", "108vh"],
            x: [0, petal.driftX, -petal.driftX * 0.6, petal.driftX * 0.4],
            opacity: [0, 0.52, 0.42, 0],
            rotateX: [0, 180, 360],
            rotateY: [0, 240, 480],
            rotateZ: [0, petal.rotateEnd],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            transformStyle: "preserve-3d",
          }}
          className="absolute top-0 will-change-transform"
        >
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="h-full w-full drop-shadow-[0_4px_8px_rgba(168,72,66,0.14)]"
          >
            <path
              d="M16 2C22 7 28 14 25 22C22 29 12 30 7 24C2 18 8 8 16 2Z"
              fill={petal.color}
              fillOpacity="0.65"
            />
            <path
              d="M16 4C16 12 15 20 12 26"
              stroke="#FFF9F0"
              strokeOpacity="0.45"
              strokeWidth="0.8"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

function BotanicalFlourish({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 64"
      fill="none"
      aria-hidden="true"
      className={`overflow-visible ${className}`}
    >
      <motion.path
        d="M130 32 C98 32, 68 18, 16 32"
        stroke="#B08948"
        strokeWidth="0.9"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M130 32 C162 32, 192 18, 244 32"
        stroke="#B08948"
        strokeWidth="0.9"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M84 26 C76 14, 62 14, 58 24 C66 28, 76 28, 84 26 Z"
        stroke="#B08948"
        strokeWidth="0.85"
        fill="#B08948"
        fillOpacity="0.08"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.45 }}
      />
      <motion.path
        d="M176 26 C184 14, 198 14, 202 24 C194 28, 184 28, 176 26 Z"
        stroke="#B08948"
        strokeWidth="0.85"
        fill="#B08948"
        fillOpacity="0.08"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.45 }}
      />
      <motion.path
        d="M130 12 C136 20, 138 28, 130 36 C122 28, 124 20, 130 12 Z"
        stroke="#9C3D38"
        strokeWidth="0.95"
        fill="#9C3D38"
        fillOpacity="0.1"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.25 }}
      />
      <motion.path
        d="M130 36 C120 32, 113 24, 117 18 C123 20, 127 27, 130 36 Z"
        stroke="#B08948"
        strokeWidth="0.9"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35 }}
      />
      <motion.path
        d="M130 36 C140 32, 147 24, 143 18 C137 20, 133 27, 130 36 Z"
        stroke="#B08948"
        strokeWidth="0.9"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35 }}
      />
      <circle cx="130" cy="43" r="2" fill="#B08948" />
    </svg>
  );
}

function InterlockingRingsCrest({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 96 54"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.circle
        cx="38"
        cy="29"
        r="16"
        stroke="#B08948"
        strokeWidth="1.15"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="58"
        cy="29"
        r="16"
        stroke="#9C3D38"
        strokeWidth="1.15"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.3, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M48 4 L51 9 L48 14 L45 9 Z"
        stroke="#B08948"
        strokeWidth="0.9"
        fill="#B08948"
        fillOpacity="0.2"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.6 }}
      />
    </svg>
  );
}

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

function TiltCard3D({
  children,
  className = "",
  maxTilt = 10,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  // Subtle scroll-linked 3D pitch so mobile users experience organic 3D depth while scrolling
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const scrollPitch = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.65 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const interactiveRotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [maxTilt, -maxTilt],
  );
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(
    [interactiveRotateX, scrollPitch],
    ([ix, sp]) => (ix as number) + (sp as number),
  );

  const sheenBackground = useMotionTemplate`radial-gradient(520px circle at ${sheenX}% ${sheenY}%, rgba(255, 248, 232, 0.32), transparent 65%)`;

  const updateTiltFromCoordinates = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;

    pointerX.set(Math.max(-0.5, Math.min(0.5, relX - 0.5)));
    pointerY.set(Math.max(-0.5, Math.min(0.5, relY - 0.5)));
    sheenX.set(Math.max(0, Math.min(100, relX * 100)));
    sheenY.set(Math.max(0, Math.min(100, relY * 100)));
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateTiltFromCoordinates(e.clientX, e.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      updateTiltFromCoordinates(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  return (
    <div style={{ perspective: 1300 }} className="w-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        onTouchMove={handleTouchMove}
        onTouchEnd={resetTilt}
        onTouchCancel={resetTilt}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative transition-shadow duration-500 will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-active:opacity-100"
        />
      </motion.div>
    </div>
  );
}

export default function WeddingInvitationPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [envelopeStage, setEnvelopeStage] = useState<
    "sealed" | "opening" | "opened"
  >("sealed");

  // Lock background scroll until the full-screen envelope has opened
  useEffect(() => {
    if (envelopeStage !== "opened") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [envelopeStage]);

  const handleOpenEnvelope = () => {
    if (envelopeStage !== "sealed") return;
    setEnvelopeStage("opening");
    window.setTimeout(() => {
      setEnvelopeStage("opened");
    }, 2050);
  };

  const isRevealed = envelopeStage === "opened";

  // Global scroll hairline progress
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end end"],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  // Gallery parallax & kinetic scroll transforms
  const { scrollYProgress: galleryScroll } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });

  const leftFrameY = useTransform(galleryScroll, [0, 1], [28, -28]);
  const rightFrameY = useTransform(galleryScroll, [0, 1], [-20, 32]);
  const marqueeShift = useTransform(galleryScroll, [0, 1], ["8%", "-16%"]);
  const floralRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <main
      ref={pageRef}
      className={`${cormorant.variable} ${jakarta.variable} relative min-h-[100svh] overflow-x-clip bg-[#FAF6F0] text-[#1C1714] selection:bg-[#9C3D38]/15 selection:text-[#1C1714]`}
      style={{ fontFamily: "var(--font-sans), sans-serif" }}
    >
      {/* Full-Screen Luxury Envelope Opening & Floating Glowing Golden Ring */}
      <FullScreenEnvelopeOverlay
        stage={envelopeStage}
        onOpen={handleOpenEnvelope}
      />

      {/* Viscous Spring Mouse & Touch Reveal Effect */}
      <ViscousMouseRevealLayer />

      {/* Fixed Bottom-Right Heirloom Pocket-Watch Countdown */}
      {isRevealed && <FixedWatchCountdown />}

      {/* Top Gilded Scroll Progress Line */}
      <motion.div
        style={{ scaleX: smoothScrollProgress }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#B08948] via-[#9C3D38] to-[#B08948]"
      />

      {/* Ambient Floating Rose & Marigold Petals */}
      <FloatingPetalsLayer />

      {/* Subtle Silk Paper Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(#1C1714 0.75px, transparent 0.75px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Ambient Botanical Watermark Halo */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: floralRotate }}
        className="pointer-events-none fixed -top-32 -right-32 z-0 h-[340px] w-[340px] opacity-[0.07] sm:-top-44 sm:-right-44 sm:h-[540px] sm:w-[540px]"
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <circle
            cx="200"
            cy="200"
            r="185"
            stroke="#B08948"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="200"
            cy="200"
            r="145"
            stroke="#9C3D38"
            strokeWidth="0.8"
          />
          {Array.from({ length: 12 }).map((_, idx) => (
            <ellipse
              key={idx}
              cx="200"
              cy="75"
              rx="18"
              ry="52"
              stroke="#B08948"
              strokeWidth="0.9"
              transform={`rotate(${idx * 30} 200 200)`}
            />
          ))}
        </svg>
      </motion.div>

      {/* SECTION 1: HERO INVITATION & 3D ARCHED PORTRAIT */}
      <section className="relative z-20 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-between px-5 pt-6 pb-16 sm:px-8 sm:pt-9 sm:pb-20 md:px-12 md:pt-12 md:pb-28">
        {/* Top Letterpress Header */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between gap-2 border-b border-[#1C1714]/15 pb-4 text-[10px] tracking-[0.14em] text-[#5C534B] uppercase sm:pb-5 sm:text-[11px] sm:tracking-[0.26em]"
        >
          <span className="truncate">{WEDDING_DATA.weddingDate} • 1:00 PM</span>
          <span
            className="shrink-0 text-sm font-medium tracking-[0.24em] text-[#9C3D38] sm:text-base sm:tracking-[0.32em]"
            style={{ fontFamily: "var(--font-serif), serif" }}
          >
            {WEDDING_DATA.monogram}
          </span>
          <span className="truncate text-right">
            {WEDDING_DATA.homePartyDate}
          </span>
        </motion.header>

        {/* Hero Split Grid */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 pt-9 sm:gap-12 sm:pt-12 lg:grid-cols-12 lg:gap-14 lg:pt-16">
          {/* Left Couple Names & Dates */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-4 flex items-center gap-3 sm:mb-5"
            >
              <span className="h-[1px] w-7 bg-[#B08948] sm:w-8" />
              <span className="text-[10px] tracking-[0.26em] text-[#9C3D38] uppercase sm:text-[11px] sm:tracking-[0.32em]">
                Sacred Wedding Invitation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }
              }
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.75rem] leading-[1.02] font-light tracking-[-0.015em] text-[#1C1714] sm:text-6xl md:text-7xl"
              style={{ fontFamily: "var(--font-serif), serif" }}
            >
              <span className="block">{WEDDING_DATA.groom.first}</span>
              <span className="block text-[2.2rem] font-normal text-[#3D352E] sm:text-5xl">
                {WEDDING_DATA.groom.last}
              </span>

              <span className="my-2.5 flex items-center gap-3 text-2xl text-[#9C3D38] italic sm:my-3 sm:gap-4 sm:text-4xl">
                <span>&amp;</span>
                <span className="h-[1px] w-12 bg-[#B08948]/50 sm:w-16" />
              </span>

              <span className="block">{WEDDING_DATA.bride.first}</span>
              <span className="block text-[2.2rem] font-normal text-[#3D352E] sm:text-5xl">
                {WEDDING_DATA.bride.last}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mt-6 max-w-md text-sm leading-relaxed font-light text-[#4E463F] sm:mt-7 sm:text-base"
            >
              {WEDDING_DATA.blessingLine}
            </motion.p>

            {/* Dual Date & Time Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
              }
              transition={{ duration: 0.85, delay: 0.6 }}
              className="mt-7 grid grid-cols-2 gap-4 border-y border-[#1C1714]/15 py-4 sm:mt-9 sm:gap-6 sm:py-5"
            >
              <div>
                <p className="text-[9px] tracking-[0.22em] text-[#9C3D38] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                  Wedding Day
                </p>
                <p
                  className="mt-1 text-xl font-normal text-[#1C1714] sm:text-2xl"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  {WEDDING_DATA.weddingDate}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.18em] text-[#9C3D38] uppercase sm:text-[11px]">
                  Starts {WEDDING_DATA.weddingStartTime}
                </p>
              </div>
              <div className="border-l border-[#1C1714]/15 pl-4 sm:pl-6">
                <p className="text-[9px] tracking-[0.22em] text-[#B08948] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                  Home Party
                </p>
                <p
                  className="mt-1 text-xl font-normal text-[#1C1714] sm:text-2xl"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  {WEDDING_DATA.homePartyDate}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.18em] text-[#6E6359] uppercase sm:text-[11px]">
                  Evening Gathering
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Floating Arch Frame (saam1.jpeg) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={
              isRevealed
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 0, scale: 0.94, y: 24 }
            }
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none"
          >
            <TiltCard3D maxTilt={10} className="group cursor-pointer">
              <div className="relative rounded-t-[165px] border border-[#B08948]/40 bg-[#F3ECE1] p-3.5 shadow-[0_28px_70px_-20px_rgba(28,23,20,0.24)] sm:rounded-t-[220px] sm:p-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[150px] border border-[#1C1714]/10 bg-[#E7DDD0] sm:rounded-t-[200px]">
                  <img
                    src="/images/saam1.jpeg"
                    alt={`${WEDDING_DATA.groom.full} and ${WEDDING_DATA.bride.full}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1714]/45 via-transparent to-transparent" />
                </div>

                {/* 3D Elevated Floating Marriage Seal Plate */}
                <div
                  style={{ transform: "translateZ(32px)" }}
                  className="mt-4 flex items-center justify-between border-t border-[#1C1714]/15 pt-3 text-[10px] tracking-[0.2em] text-[#5C534B] uppercase sm:mt-5 sm:pt-3.5 sm:text-[11px] sm:tracking-[0.24em]"
                >
                  <span>Forever Begins</span>
                  <span
                    className="text-sm tracking-[0.12em] text-[#9C3D38] italic normal-case sm:text-base sm:tracking-[0.14em]"
                    style={{ fontFamily: "var(--font-serif), serif" }}
                  >
                    {WEDDING_DATA.groom.first} &amp; {WEDDING_DATA.bride.first}
                  </span>
                </div>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: FLORAL INTERLUDE & 3D PARALLAX GALLERY (saam2 & saam3) */}
      <section
        ref={galleryRef}
        className="relative z-20 border-t border-[#1C1714]/15 py-16 sm:py-24 md:py-36"
      >
        {/* Center Self-Drawing Botanical Flourish */}
        <div className="mx-auto mb-8 flex flex-col items-center px-5 text-center sm:mb-10">
          <BotanicalFlourish className="h-12 w-56 sm:h-14 sm:w-64" />
          <p className="mt-2.5 text-[10px] tracking-[0.26em] text-[#9C3D38] uppercase sm:mt-3 sm:text-[11px] sm:tracking-[0.3em]">
            Two Hearts, One Destiny
          </p>
        </div>

        {/* Scroll-Driven Kinetic Typography Ribbon */}
        <div className="overflow-hidden py-2 sm:py-3">
          <motion.p
            style={{ x: marqueeShift, fontFamily: "var(--font-serif), serif" }}
            className="whitespace-nowrap text-4xl font-light tracking-tight text-[#1C1714]/[0.07] italic sm:text-7xl md:text-8xl"
          >
            {WEDDING_DATA.groom.full} &amp; {WEDDING_DATA.bride.full} —{" "}
            {WEDDING_DATA.weddingDate} ({WEDDING_DATA.weddingStartTime}) —{" "}
            {WEDDING_DATA.homePartyDate} —
          </motion.p>
        </div>

        {/* Staggered 3D Parallax Frames */}
        <div className="mx-auto mt-8 max-w-6xl px-5 sm:mt-12 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 items-start gap-12 sm:gap-16 md:grid-cols-12 md:gap-12">
            {/* Left Frame: saam2.jpeg */}
            <motion.div
              style={{ y: leftFrameY }}
              className="mx-auto w-full max-w-md md:col-span-6 md:max-w-none"
            >
              <TiltCard3D maxTilt={9} className="group">
                <div className="border border-[#B08948]/35 bg-[#F3ECE1] p-3.5 shadow-[0_24px_60px_-18px_rgba(28,23,20,0.2)] sm:p-5">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#E7DDD0]">
                    <img
                      src="/images/saam2.jpeg"
                      alt="Samuel and Deepa portrait"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div
                    style={{ transform: "translateZ(26px)" }}
                    className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.2em] text-[#5C534B] uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.24em]"
                  >
                    <span>I / Promise</span>
                    <span className="text-[#9C3D38]">
                      {WEDDING_DATA.weddingDate} • 1:00 PM
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>

            {/* Right Quote + Frame: saam3.jpeg */}
            <motion.div
              style={{ y: rightFrameY }}
              className="mx-auto w-full max-w-md md:col-span-6 md:max-w-none md:pt-20"
            >
              <motion.blockquote
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9 }}
                className="mb-10 border-l-2 border-[#9C3D38]/60 pl-5 sm:mb-14 sm:pl-6"
              >
                <p
                  className="text-xl leading-snug font-light text-[#1C1714] italic sm:text-3xl"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  &ldquo;Whatever our souls are made of, yours and mine are the
                  same.&rdquo;
                </p>
                <footer className="mt-2.5 text-[10px] tracking-[0.24em] text-[#786D63] uppercase sm:mt-3 sm:text-[11px] sm:tracking-[0.28em]">
                  — Emily Bront&euml;
                </footer>
              </motion.blockquote>

              <TiltCard3D maxTilt={9} className="group">
                <div className="border border-[#B08948]/35 bg-[#F3ECE1] p-3.5 shadow-[0_24px_60px_-18px_rgba(28,23,20,0.2)] sm:p-5">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#E7DDD0]">
                    <img
                      src="/images/saam3.jpeg"
                      alt="Samuel and Deepa together"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div
                    style={{ transform: "translateZ(26px)" }}
                    className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.2em] text-[#5C534B] uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.24em]"
                  >
                    <span>II / Togetherness</span>
                    <span className="text-[#B08948]">
                      {WEDDING_DATA.homePartyDate}
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WEDDING DAY (25TH MANGSIR • AFTER 1:00 PM) & HOME PARTY (26TH MANGSIR) */}
      <section className="relative z-20 mx-auto max-w-6xl border-t border-[#1C1714]/15 px-5 py-16 sm:px-8 sm:py-24 md:px-12 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <InterlockingRingsCrest className="mx-auto mb-3.5 h-11 w-22 sm:mb-4 sm:h-12 sm:w-24" />
          <p className="text-[10px] tracking-[0.28em] text-[#9C3D38] uppercase sm:text-[11px] sm:tracking-[0.32em]">
            Save The Dates
          </p>
          <h2
            className="mt-2 text-3xl font-light text-[#1C1714] sm:text-5xl"
            style={{ fontFamily: "var(--font-serif), serif" }}
          >
            Celebration Events
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:gap-12">
          {WEDDING_DATA.celebrations.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.85, delay: idx * 0.15 }}
            >
              <TiltCard3D maxTilt={7} className="group h-full">
                <div className="flex h-full flex-col justify-between border border-[#B08948]/40 bg-[#F3ECE1]/85 p-6 shadow-[0_22px_55px_-20px_rgba(28,23,20,0.16)] sm:p-8 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#1C1714]/15 pb-3.5 sm:pb-4">
                      <span className="text-[10px] tracking-[0.24em] text-[#9C3D38] uppercase sm:text-[11px] sm:tracking-[0.28em]">
                        {item.tag}
                      </span>
                      <span
                        className="text-base text-[#B08948] italic sm:text-lg"
                        style={{ fontFamily: "var(--font-serif), serif" }}
                      >
                        {item.index}
                      </span>
                    </div>

                    <p
                      style={{
                        fontFamily: "var(--font-serif), serif",
                        transform: "translateZ(24px)",
                      }}
                      className="mt-5 text-3xl font-normal text-[#1C1714] sm:mt-7 sm:text-5xl"
                    >
                      {item.date}
                    </p>

                    <h3
                      className="mt-2.5 text-xl font-normal text-[#9C3D38] sm:mt-3 sm:text-2xl"
                      style={{ fontFamily: "var(--font-serif), serif" }}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[11px] tracking-[0.18em] text-[#786D63] uppercase sm:text-xs sm:tracking-[0.2em]">
                      {item.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed font-light text-[#4E463F] sm:mt-5">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#1C1714]/10 pt-3.5 text-[10px] tracking-[0.22em] text-[#5C534B] uppercase sm:mt-8 sm:pt-4 sm:text-[11px] sm:tracking-[0.24em]">
                    {WEDDING_DATA.locationCity}
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: VENUE & LIVE GOOGLE MAPS (FINAL SECTION - NO FOOTER) */}
      <section className="relative z-20 mx-auto max-w-6xl border-t border-[#1C1714]/15 px-5 pt-16 pb-36 sm:px-8 sm:pt-24 sm:pb-32 md:px-12 md:pt-32 md:pb-32">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12">
          {/* Left Venue Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-5"
          >
            <p className="text-[10px] tracking-[0.28em] text-[#9C3D38] uppercase sm:text-[11px] sm:tracking-[0.32em]">
              Destination &amp; Directions
            </p>
            <h2
              className="mt-2 text-3xl font-light text-[#1C1714] sm:text-5xl"
              style={{ fontFamily: "var(--font-serif), serif" }}
            >
              {WEDDING_DATA.venueTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed font-light text-[#4E463F] sm:mt-4">
              {WEDDING_DATA.venueAddress}
            </p>

            <div className="mt-6 space-y-3.5 border-y border-[#1C1714]/15 py-5 sm:mt-8 sm:space-y-4 sm:py-6">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11px] tracking-[0.2em] text-[#786D63] uppercase sm:text-xs sm:tracking-[0.22em]">
                  Wedding Ceremony
                </span>
                <span
                  className="text-right text-lg text-[#1C1714] sm:text-xl"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  {WEDDING_DATA.weddingDate} ({WEDDING_DATA.weddingStartTime})
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11px] tracking-[0.2em] text-[#786D63] uppercase sm:text-xs sm:tracking-[0.22em]">
                  Home Party
                </span>
                <span
                  className="text-right text-lg text-[#1C1714] sm:text-xl"
                  style={{ fontFamily: "var(--font-serif), serif" }}
                >
                  {WEDDING_DATA.homePartyDate}
                </span>
              </div>
            </div>

            <a
              href={WEDDING_DATA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[48px] w-full items-center justify-center border border-[#1C1714] bg-[#1C1714] px-7 py-3.5 text-xs tracking-[0.24em] text-[#FAF6F0] uppercase transition-colors duration-300 hover:border-[#9C3D38] hover:bg-[#9C3D38] sm:mt-8 sm:w-auto sm:tracking-[0.26em]"
            >
              Get Live Directions &rarr;
            </a>
          </motion.div>

          {/* Right Live Google Map Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="border border-[#B08948]/40 bg-[#F3ECE1] p-2.5 shadow-[0_24px_60px_-18px_rgba(28,23,20,0.18)] sm:p-4">
              <div className="relative h-[340px] w-full overflow-hidden bg-[#E7DDD0] sm:h-[420px] md:h-[480px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d391.5403963120514!2d85.32503799304618!3d27.621936953181535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2snp!4v1796792433542!5m2!1sen!2snp"
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Samuel and Deepa Wedding Location"
                  className="h-full w-full"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
