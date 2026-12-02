"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// ✏️ Add more photos here — just drop them in public/photos and list them.
const PHOTOS = [
  "/photos/IMG_1.jpeg",
  "/photos/IMG_2.jpeg",
  "/photos/IMG_3.jpeg",
  "/photos/IMG_4.jpeg",
  "/photos/IMG_5.jpeg",
  "/photos/pic1.jpeg",
];

const TITLE = "Our moments ❤️";

// Seconds for one full loop through all photos (bigger = slower)
const LOOP_SECONDS = PHOTOS.length * 5;

// Small tilt for each photo so they don't hang perfectly straight
const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5];

export default function PhotoCarousel() {
  // The list is rendered twice side by side. The strip slides left by
  // exactly one copy, then jumps back — so after the last photo the
  // first one follows seamlessly, forever.
  const strip = [...PHOTOS, ...PHOTOS];

  return (
    <div className="w-full">
      <motion.h1
        className="sectionTitle"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        {TITLE}
      </motion.h1>

      <div className="carouselWall">
        <div className="carouselViewport">
          <div
            className="carouselTrack"
            style={{ animationDuration: `${LOOP_SECONDS}s` }}
          >
            {strip.map((src, i) => (
              <div
                key={i}
                className="carouselItem"
                aria-hidden={i >= PHOTOS.length}
              >
                {/* Piece of the clothesline, sagging a little between photos */}
                <svg
                  className="clothesline"
                  viewBox="0 0 100 30"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 10 Q50 22 100 10"
                    fill="none"
                    stroke="rgba(245, 230, 210, 0.85)"
                    strokeWidth="1.4"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>

                {/* Fairy-light bulb where two pieces of line meet */}
                <span
                  className="fairyBulb"
                  style={{ animationDelay: `${(i % 4) * 0.7}s` }}
                />

                {/* The hanging photo */}
                <div
                  className="carouselCard"
                  style={
                    {
                      "--tilt": `${TILTS[i % TILTS.length]}deg`,
                      animationDelay: `${(i % 5) * -0.9}s`,
                    } as React.CSSProperties
                  }
                >
                  <Clothespin />
                  <div className="carouselImage">
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 60vw, 260px"
                      className="object-cover"
                      priority={i < 3}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Small wooden clothespin with a metal spring
function Clothespin() {
  return (
    <svg className="clothespin" viewBox="0 0 18 48">
      <defs>
        <linearGradient id="pinWood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a8703a" />
          <stop offset="45%" stopColor="#e2ab6e" />
          <stop offset="100%" stopColor="#9a6532" />
        </linearGradient>
        <linearGradient id="pinSpring" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f2f2" />
          <stop offset="50%" stopColor="#9a9a9a" />
          <stop offset="100%" stopColor="#5a5a5a" />
        </linearGradient>
      </defs>

      {/* Two wooden halves */}
      <path d="M2 2 Q2 0 4 0 L8.4 0 L8.4 46 Q8.4 48 6.4 48 L4 48 Q2 48 2 46 Z" fill="url(#pinWood)" />
      <path d="M9.6 0 L14 0 Q16 0 16 2 L16 46 Q16 48 14 48 L11.6 48 Q9.6 48 9.6 46 Z" fill="url(#pinWood)" />
      <line x1="9" y1="0" x2="9" y2="48" stroke="#5c3a17" strokeWidth="0.9" />

      {/* Wood grain */}
      <g stroke="#7a4d22" strokeWidth="0.4" opacity="0.45" fill="none">
        <path d="M4 4 Q5 20 4 44" />
        <path d="M6.5 3 Q7 24 6.2 45" />
        <path d="M12 4 Q11.5 22 12.4 44" />
        <path d="M14.2 6 Q14.6 24 14 42" />
      </g>

      {/* Metal spring */}
      <rect x="0.5" y="21" width="17" height="6" rx="3" fill="url(#pinSpring)" />
      <rect x="0.5" y="21" width="17" height="6" rx="3" fill="none" stroke="#4a4a4a" strokeWidth="0.5" />
    </svg>
  );
}
