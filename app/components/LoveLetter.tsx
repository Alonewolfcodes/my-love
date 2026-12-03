"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Rose from "./Rose";
import { SEAL_PATH } from "./shapes";

// ✏️ The letter text. Each paragraph fades in one after another.
const LETTER = {
  greeting: "To my butterfly 🦋",
  paragraphs: [
    "If I had to describe you, I would describe you through the seasons.",
    "You look beautiful every time, yet every season remains only for a while.",
    "You shine like summer, your hair falls like the monsoon, and your presence arrives like winter.",
    "You are the seasons I wish to witness, time and time again.",
  ],
  closing: "Forever yours,",
  signature: "From your cupcake 🧁",
};

// 0 = closed envelope, 1 = flap open, 2 = letter sliding out, 3 = letter unfolded
type Stage = 0 | 1 | 2 | 3;

export default function LoveLetter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.7 });
  const [stage, setStage] = useState<Stage>(0);

  useEffect(() => {
    if (!inView) return;

    const timers = [
      setTimeout(() => setStage(1), 2500), // flap opens
      setTimeout(() => setStage(2), 4000), // letter slides out
      setTimeout(() => setStage(3), 6000), // letter unfolds
    ];

    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="letter"
      className="letterSection relative z-[1] min-h-screen flex flex-col items-center justify-start sm:justify-center px-4 pt-8 pb-28 sm:py-24"
    >
      <motion.h2
        className="sectionTitle"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        A little something for you 💌
      </motion.h2>

      <div className="letterScene mt-8 sm:mt-16">
        {stage === 3 && <OpenLetter />}
        <Envelope stage={stage} inView={inView} />
      </div>
    </section>
  );
}

function Envelope({ stage, inView }: { stage: Stage; inView: boolean }) {
  // Flap is open only while the letter comes out; afterwards it closes again
  const flapOpen = stage === 1 || stage === 2;
  const parked = stage === 3;

  return (
    <motion.div
      layout
      className={parked ? "envelope envelopeParked" : "envelope"}
      initial={{ opacity: 0, y: 80, scale: 0.8 }}
      animate={
        inView
          ? {
              opacity: 1,
              y: 0,
              scale: 1,
              rotate: parked ? -9 : stage === 0 ? [0, -3, 3, -2, 0] : 0,
            }
          : {}
      }
      transition={{
        duration: 0.9,
        ease: "easeOut",
        rotate: parked ? { duration: 1 } : { delay: 0.9, duration: 0.6 },
        layout: { duration: 1, ease: "easeInOut" },
      }}
    >
      {/* Back of the envelope */}
      <div className="envelopeBack" />

      {/* The letter tucked inside (leaves the envelope when it unfolds) */}
      {!parked && (
        <motion.div
          layoutId="love-letter"
          className="envelopeLetter"
          animate={{ y: stage >= 2 ? "-58%" : "0%" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        >
          <div className="paperSheet" />
          <span className="envelopeLetterHint">{LETTER.greeting}</span>
        </motion.div>
      )}

      {/* Front pocket. Each wrapper casts a soft shadow shaped like its fold. */}
      <div className="envelopeFold">
        <div className="envelopeSide envelopeLeft" />
        <div className="envelopeSide envelopeRight" />
      </div>
      <div className="envelopeFold envelopeFoldBottom">
        <div className="envelopeSide envelopeBottom" />
      </div>

      {/* Crisp crease highlights along the fold edges */}
      <svg className="envelopeCreases" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0.5 99.5 L50 46 L99.5 99.5" stroke="rgba(255,220,220,0.28)" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M0.5 0.5 L52 54" stroke="rgba(0,0,0,0.25)" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" />
        <path d="M99.5 0.5 L48 54" stroke="rgba(0,0,0,0.25)" strokeWidth="0.5" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Top flap that opens */}
      <motion.div
        className="envelopeFlap"
        initial={false}
        animate={{ rotateX: flapOpen ? 180 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut", delay: parked ? 0.8 : 0 }}
        style={{ zIndex: flapOpen ? 1 : 5 }}
      >
        <div className="envelopeFlapFace" />
      </motion.div>

      {/* Wax seal */}
      <AnimatePresence>
        {!flapOpen && (
          <motion.div
            className="waxSeal"
            initial={parked ? { scale: 0, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0, transition: { duration: 0.3 } }}
            transition={{ delay: parked ? 1.6 : 0, type: "spring", stiffness: 300, damping: 15 }}
          >
            <WaxSeal />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Gold wax seal: irregular wax blob, pressed-in centre, raised heart
function WaxSeal() {
  const heart =
    "M50 62 C40 54 33 48 33 41 C33 36 37 32 42 32 C46 32 48.5 34.5 50 37 C51.5 34.5 54 32 58 32 C63 32 67 36 67 41 C67 48 60 54 50 62 Z";

  return (
    <svg viewBox="0 0 100 100" className="waxSealSvg">
      <defs>
        <radialGradient id="sealGold" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff2bd" />
          <stop offset="22%" stopColor="#efc75a" />
          <stop offset="60%" stopColor="#c08d2c" />
          <stop offset="100%" stopColor="#6e4b10" />
        </radialGradient>
        <radialGradient id="sealPress" cx="60%" cy="65%" r="70%">
          <stop offset="0%" stopColor="#e6bb52" />
          <stop offset="100%" stopColor="#a87a22" />
        </radialGradient>
        <linearGradient id="sealHeart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbe08c" />
          <stop offset="100%" stopColor="#b58324" />
        </linearGradient>
        {/* Bumpy, shiny wax surface */}
        <filter id="waxShine" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2" result="noise" />
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="blur" />
          <feComposite in="noise" in2="blur" operator="arithmetic" k1="0" k2="0.12" k3="1" k4="0" result="bump" />
          <feSpecularLighting in="bump" surfaceScale="4" specularConstant="0.9" specularExponent="20" lightingColor="#fff6d6" result="spec">
            <feDistantLight azimuth="225" elevation="42" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.7" k4="0" />
        </filter>
      </defs>

      <g filter="url(#waxShine)">
        <path d={SEAL_PATH} fill="url(#sealGold)" />
        {/* Pressed-in centre: shadow top-left, light bottom-right */}
        <circle cx="49" cy="49" r="30" fill="#5e3f0c" opacity="0.55" />
        <circle cx="51" cy="51" r="30" fill="#fff0b0" opacity="0.55" />
        <circle cx="50" cy="50" r="29.5" fill="url(#sealPress)" />
        {/* Raised heart: highlight top-left, shadow bottom-right */}
        <path d={heart} fill="#fff4c6" opacity="0.8" transform="translate(-0.8 -0.8)" />
        <path d={heart} fill="#5e3f0c" opacity="0.6" transform="translate(1 1.2)" />
        <path d={heart} fill="url(#sealHeart)" />
      </g>
    </svg>
  );
}

function OpenLetter() {
  const lines = [
    { text: LETTER.greeting, className: "letterGreeting" },
    ...LETTER.paragraphs.map((p) => ({ text: p, className: "letterParagraph" })),
    { text: LETTER.closing, className: "letterClosing" },
    { text: LETTER.signature, className: "letterSignature" },
  ];

  return (
    <motion.div
      layoutId="love-letter"
      className="letterPaper"
      transition={{ duration: 0.9, ease: "easeInOut" }}
    >
      {/* Aged paper with torn edges */}
      <div className="paperSheet" />

      {/* Rose drops onto the letter once it has fully opened */}
      <Rose delay={1.4} />

      {lines.map((line, i) => (
        <motion.p
          key={i}
          className={line.className}
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1 + i * 0.6, duration: 0.8, ease: "easeOut" }}
        >
          {line.text}
        </motion.p>
      ))}
    </motion.div>
  );
}
