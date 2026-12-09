'use client';

import React, { useRef } from 'react';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
});

const WEDDING_DATA = {
  groom: {
    first: 'Samuel',
    last: 'Sunuwar',
    full: 'Samuel Sunuwar',
  },
  bride: {
    first: 'Deepa',
    last: 'Bucha Magar',
    full: 'Deepa Bucha Magar',
  },
  monogram: 'S & D',
  weddingDate: '25th Mangsir',
  homePartyDate: '26th Mangsir',
  locationCity: 'Thecho, Lalitpur',
  venueTitle: 'The Wedding & Home Celebration',
  venueAddress: 'Thecho, Lalitpur, Kathmandu Valley, Nepal',
  googleMapsUrl: 'https://maps.google.com/?q=27.621937,85.325038',
  blessingLine:
    'With joyful hearts and the blessings of our parents and elders, we invite you to grace the sacred union of our lives.',
  celebrations: [
    {
      index: '01',
      tag: 'Sacred Union',
      date: '25th Mangsir',
      title: 'The Wedding Ceremony',
      subtitle: 'Traditional Vows, Sindoor & Blessings',
      description:
        'Join us as two families unite in sacred tradition, surrounded by marigold garlands, ancestral blessings, and timeless rituals.',
    },
    {
      index: '02',
      tag: 'Warm Gathering',
      date: '26th Mangsir',
      title: 'The Home Party',
      subtitle: 'Evening Feast, Music & Celebration',
      description:
        'An intimate celebration at home filled with laughter, warm hospitality, festive dining, and cherished moments together.',
    },
  ],
};

// Deterministic petal coordinates for 60fps GPU-accelerated drift without hydration mismatch
const FLOATING_PETALS = [
  { id: 1, left: '6%', size: 15, duration: 15, delay: 0, driftX: 36, rotateEnd: 320, color: '#C87D6B' },
  { id: 2, left: '19%', size: 12, duration: 19, delay: 2.5, driftX: -28, rotateEnd: -280, color: '#D9A760' },
  { id: 3, left: '33%', size: 16, duration: 17, delay: 5, driftX: 42, rotateEnd: 390, color: '#B85D52' },
  { id: 4, left: '49%', size: 13, duration: 21, delay: 1.5, driftX: -36, rotateEnd: 260, color: '#DFB168' },
  { id: 5, left: '65%', size: 15, duration: 16, delay: 4, driftX: 32, rotateEnd: -340, color: '#C87D6B' },
  { id: 6, left: '79%', size: 13, duration: 20, delay: 6.5, driftX: -40, rotateEnd: 310, color: '#A84842' },
  { id: 7, left: '91%', size: 15, duration: 18, delay: 3, driftX: -26, rotateEnd: -290, color: '#D9A760' },
];

function FloatingPetalsLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {FLOATING_PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -40, x: 0, opacity: 0, rotateX: 0, rotateY: 0, rotateZ: 0 }}
          animate={{
            y: ['0vh', '108vh'],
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
            ease: 'linear',
          }}
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
            transformStyle: 'preserve-3d',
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

function BotanicalFlourish({ className = '' }: { className?: string }) {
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

function InterlockingRingsCrest({ className = '' }: { className?: string }) {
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

function TiltCard3D({ children, className = '', maxTilt = 10 }: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);

  // Subtle scroll-linked 3D pitch so mobile users experience organic 3D depth while scrolling
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  const scrollPitch = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);

  const springConfig = { stiffness: 150, damping: 20, mass: 0.65 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const interactiveRotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(
    [interactiveRotateX, scrollPitch],
    ([ix, sp]) => (ix as number) + (sp as number)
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
          transformStyle: 'preserve-3d',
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

  // Global scroll hairline progress
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ['start start', 'end end'],
  });
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  // Gallery parallax & kinetic scroll transforms (calibrated for both mobile & desktop)
  const { scrollYProgress: galleryScroll } = useScroll({
    target: galleryRef,
    offset: ['start end', 'end start'],
  });

  const leftFrameY = useTransform(galleryScroll, [0, 1], [28, -28]);
  const rightFrameY = useTransform(galleryScroll, [0, 1], [-20, 32]);
  const marqueeShift = useTransform(galleryScroll, [0, 1], ['8%', '-16%']);
  const floralRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <main
      ref={pageRef}
      className={`${cormorant.variable} ${jakarta.variable} relative min-h-[100svh] overflow-x-clip bg-[#FAF6F0] text-[#1C1714] selection:bg-[#9C3D38]/15 selection:text-[#1C1714]`}
      style={{ fontFamily: 'var(--font-sans), sans-serif' }}
    >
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
          backgroundImage: 'radial-gradient(#1C1714 0.75px, transparent 0.75px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Ambient Botanical Watermark Halo */}
      <motion.div
        aria-hidden="true"
        style={{ rotate: floralRotate }}
        className="pointer-events-none fixed -top-32 -right-32 z-0 h-[340px] w-[340px] opacity-[0.07] sm:-top-44 sm:-right-44 sm:h-[540px] sm:w-[540px]"
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <circle cx="200" cy="200" r="185" stroke="#B08948" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="145" stroke="#9C3D38" strokeWidth="0.8" />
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
        {/* Top Letterpress Header (Mobile-Fit Single Row) */}
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between gap-2 border-b border-[#1C1714]/15 pb-4 text-[10px] tracking-[0.15em] text-[#5C534B] uppercase sm:pb-5 sm:text-[11px] sm:tracking-[0.26em]"
        >
          <span className="truncate">{WEDDING_DATA.weddingDate}</span>
          <span
            className="shrink-0 text-sm font-medium tracking-[0.24em] text-[#9C3D38] sm:text-base sm:tracking-[0.32em]"
            style={{ fontFamily: 'var(--font-serif), serif' }}
          >
            {WEDDING_DATA.monogram}
          </span>
          <span className="truncate text-right">{WEDDING_DATA.homePartyDate}</span>
        </motion.header>

        {/* Hero Split Grid */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 pt-9 sm:gap-12 sm:pt-12 lg:grid-cols-12 lg:gap-14 lg:pt-16">
          {/* Left Couple Names & Dates */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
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
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-[2.75rem] leading-[1.02] font-light tracking-[-0.015em] text-[#1C1714] sm:text-6xl md:text-7xl"
              style={{ fontFamily: 'var(--font-serif), serif' }}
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
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45 }}
              className="mt-6 max-w-md text-sm leading-relaxed font-light text-[#4E463F] sm:mt-7 sm:text-base"
            >
              {WEDDING_DATA.blessingLine}
            </motion.p>

            {/* Dual Date Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.6 }}
              className="mt-7 grid grid-cols-2 gap-4 border-y border-[#1C1714]/15 py-4 sm:mt-9 sm:gap-6 sm:py-5"
            >
              <div>
                <p className="text-[9px] tracking-[0.22em] text-[#9C3D38] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                  Wedding Day
                </p>
                <p
                  className="mt-1 text-xl font-normal text-[#1C1714] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-serif), serif' }}
                >
                  {WEDDING_DATA.weddingDate}
                </p>
              </div>
              <div className="border-l border-[#1C1714]/15 pl-4 sm:pl-6">
                <p className="text-[9px] tracking-[0.22em] text-[#B08948] uppercase sm:text-[10px] sm:tracking-[0.26em]">
                  Home Party
                </p>
                <p
                  className="mt-1 text-xl font-normal text-[#1C1714] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-serif), serif' }}
                >
                  {WEDDING_DATA.homePartyDate}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Floating Arch Frame (saam1.jpeg) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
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
                  style={{ transform: 'translateZ(32px)' }}
                  className="mt-4 flex items-center justify-between border-t border-[#1C1714]/15 pt-3 text-[10px] tracking-[0.2em] text-[#5C534B] uppercase sm:mt-5 sm:pt-3.5 sm:text-[11px] sm:tracking-[0.24em]"
                >
                  <span>Forever Begins</span>
                  <span
                    className="text-sm tracking-[0.12em] text-[#9C3D38] italic normal-case sm:text-base sm:tracking-[0.14em]"
                    style={{ fontFamily: 'var(--font-serif), serif' }}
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
            style={{ x: marqueeShift, fontFamily: 'var(--font-serif), serif' }}
            className="whitespace-nowrap text-4xl font-light tracking-tight text-[#1C1714]/[0.07] italic sm:text-7xl md:text-8xl"
          >
            {WEDDING_DATA.groom.full} &amp; {WEDDING_DATA.bride.full} —{' '}
            {WEDDING_DATA.weddingDate} — {WEDDING_DATA.homePartyDate} —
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
                    style={{ transform: 'translateZ(26px)' }}
                    className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.2em] text-[#5C534B] uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.24em]"
                  >
                    <span>I / Promise</span>
                    <span className="text-[#9C3D38]">{WEDDING_DATA.weddingDate}</span>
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
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9 }}
                className="mb-10 border-l-2 border-[#9C3D38]/60 pl-5 sm:mb-14 sm:pl-6"
              >
                <p
                  className="text-xl leading-snug font-light text-[#1C1714] italic sm:text-3xl"
                  style={{ fontFamily: 'var(--font-serif), serif' }}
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
                    style={{ transform: 'translateZ(26px)' }}
                    className="mt-3.5 flex items-center justify-between text-[10px] tracking-[0.2em] text-[#5C534B] uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.24em]"
                  >
                    <span>II / Togetherness</span>
                    <span className="text-[#B08948]">{WEDDING_DATA.homePartyDate}</span>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WEDDING DAY (25TH MANGSIR) & HOME PARTY (26TH MANGSIR) */}
      <section className="relative z-20 mx-auto max-w-6xl border-t border-[#1C1714]/15 px-5 py-16 sm:px-8 sm:py-24 md:px-12 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.85 }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <InterlockingRingsCrest className="mx-auto mb-3.5 h-11 w-22 sm:mb-4 sm:h-12 sm:w-24" />
          <p className="text-[10px] tracking-[0.28em] text-[#9C3D38] uppercase sm:text-[11px] sm:tracking-[0.32em]">
            Save The Dates
          </p>
          <h2
            className="mt-2 text-3xl font-light text-[#1C1714] sm:text-5xl"
            style={{ fontFamily: 'var(--font-serif), serif' }}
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
              viewport={{ once: true, margin: '-50px' }}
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
                        style={{ fontFamily: 'var(--font-serif), serif' }}
                      >
                        {item.index}
                      </span>
                    </div>

                    <p
                      style={{
                        fontFamily: 'var(--font-serif), serif',
                        transform: 'translateZ(24px)',
                      }}
                      className="mt-5 text-3xl font-normal text-[#1C1714] sm:mt-7 sm:text-5xl"
                    >
                      {item.date}
                    </p>

                    <h3
                      className="mt-2.5 text-xl font-normal text-[#9C3D38] sm:mt-3 sm:text-2xl"
                      style={{ fontFamily: 'var(--font-serif), serif' }}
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
      <section className="relative z-20 mx-auto max-w-6xl border-t border-[#1C1714]/15 px-5 pt-16 pb-16 sm:px-8 sm:pt-24 sm:pb-24 md:px-12 md:pt-32 md:pb-32">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12">
          {/* Left Venue Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.85 }}
            className="lg:col-span-5"
          >
            <p className="text-[10px] tracking-[0.28em] text-[#9C3D38] uppercase sm:text-[11px] sm:tracking-[0.32em]">
              Destination &amp; Directions
            </p>
            <h2
              className="mt-2 text-3xl font-light text-[#1C1714] sm:text-5xl"
              style={{ fontFamily: 'var(--font-serif), serif' }}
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
                  className="text-lg text-[#1C1714] sm:text-xl"
                  style={{ fontFamily: 'var(--font-serif), serif' }}
                >
                  {WEDDING_DATA.weddingDate}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[11px] tracking-[0.2em] text-[#786D63] uppercase sm:text-xs sm:tracking-[0.22em]">
                  Home Party
                </span>
                <span
                  className="text-lg text-[#1C1714] sm:text-xl"
                  style={{ fontFamily: 'var(--font-serif), serif' }}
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
            viewport={{ once: true, margin: '-60px' }}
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