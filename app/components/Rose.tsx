"use client";

import { motion } from "framer-motion";
import { LEAF_PATH, LEAF_VEINS } from "./shapes";

// A long-stemmed red rose that drops onto the letter, then gently sways
// and lets a petal fall every now and then.

const FALLING_PETALS = [
  { x: 30, delay: 2.5, rotate: 220 },
  { x: -20, delay: 6.5, rotate: -180 },
  { x: 50, delay: 10.5, rotate: 300 },
];

export default function Rose({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      className="letterRose"
      initial={{ opacity: 0, y: -160, rotate: -70, scale: 0.7 }}
      animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 60, damping: 11 }}
    >
      {/* Gentle sway once it has landed */}
      <motion.div
        className="letterRoseSway"
        animate={{ rotate: [0, 2.5, 0, -2, 0] }}
        transition={{ delay: delay + 1.5, duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <RoseArt />
      </motion.div>

      {/* Petals drifting down onto the letter */}
      {FALLING_PETALS.map((p, i) => (
        <motion.span
          key={i}
          className="fallingPetal"
          initial={{ opacity: 0, x: 0, y: 0, rotate: 0 }}
          animate={{
            opacity: [0, 1, 1, 0],
            x: [0, p.x * 0.4, p.x],
            y: [0, 120, 260],
            rotate: [0, p.rotate * 0.5, p.rotate],
          }}
          transition={{
            delay: delay + p.delay,
            duration: 5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatDelay: 7,
          }}
        />
      ))}
    </motion.div>
  );
}


function RoseArt() {
  return (
    <svg viewBox="0 0 220 280" className="roseSvg">
      <defs>
        {/* Rounded, lit look for each petal */}
        <filter id="petalLight" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="blur" />
          <feSpecularLighting in="blur" surfaceScale="4" specularConstant="0.32" specularExponent="11" lightingColor="#ff7a88" result="spec">
            <feDistantLight azimuth="235" elevation="48" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.3" k4="0" />
        </filter>
        {/* Velvet grain over the whole rose */}
        <filter id="velvet" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="noise" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.22 0" result="grain" />
          <feComposite in="grain" in2="SourceAlpha" operator="in" result="grainIn" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="grainIn" />
          </feMerge>
        </filter>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="leafLight" x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
          <feSpecularLighting in="blur" surfaceScale="3" specularConstant="0.5" specularExponent="22" lightingColor="#e9ffd9" result="spec">
            <feDistantLight azimuth="235" elevation="50" />
          </feSpecularLighting>
          <feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn" />
          <feComposite in="SourceGraphic" in2="specIn" operator="arithmetic" k1="0" k2="1" k3="0.45" k4="0" />
        </filter>

        <radialGradient id="pBack" cx="50%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#7a0614" />
          <stop offset="100%" stopColor="#2e0005" />
        </radialGradient>
        <linearGradient id="pCore" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c41a30" />
          <stop offset="50%" stopColor="#8a0018" />
          <stop offset="100%" stopColor="#3d0007" />
        </linearGradient>
        <linearGradient id="pMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d21f36" />
          <stop offset="45%" stopColor="#a00c22" />
          <stop offset="100%" stopColor="#47000b" />
        </linearGradient>
        <linearGradient id="pFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e3324a" />
          <stop offset="15%" stopColor="#c0122b" />
          <stop offset="65%" stopColor="#82001a" />
          <stop offset="100%" stopColor="#45000a" />
        </linearGradient>
        <linearGradient id="pCurlL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d92a42" />
          <stop offset="45%" stopColor="#a80d25" />
          <stop offset="100%" stopColor="#4f000c" />
        </linearGradient>
        <linearGradient id="pCurlR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#cc2640" />
          <stop offset="45%" stopColor="#9e0b23" />
          <stop offset="100%" stopColor="#47000b" />
        </linearGradient>
        <linearGradient id="stemGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1d4a1a" />
          <stop offset="45%" stopColor="#4c8f3a" />
          <stop offset="100%" stopColor="#1a3f17" />
        </linearGradient>
        <linearGradient id="leafA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5fa64a" />
          <stop offset="50%" stopColor="#2f6e2a" />
          <stop offset="100%" stopColor="#173f16" />
        </linearGradient>
        <linearGradient id="sepal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f7f33" />
          <stop offset="100%" stopColor="#1b4417" />
        </linearGradient>
      </defs>

      <g filter="url(#velvet)">
        {/* Stem with cylinder shading and a highlight */}
        <path d="M122 118 C112 160 92 210 52 272" stroke="url(#stemGrad)" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M120 120 C110 162 90 210 51 270" stroke="#7fc067" strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.55" />

        {/* Thorns */}
        <path d="M108 168 C104 166 99 165 95 166 C100 168 103 171 105 175 Z" fill="#5a3a1a" />
        <path d="M84 214 C88 210 92 208 96 208 C92 211 90 214 89 219 Z" fill="#5a3a1a" />
        <path d="M68 240 C64 238 59 238 55 239 C60 241 63 244 64 248 Z" fill="#5a3a1a" />

        {/* Leaves with serrated edges and veins */}
        <g transform="translate(100 176) rotate(200)" filter="url(#leafLight)">
          <path d={LEAF_PATH} fill="url(#leafA)" />
          <path d={LEAF_VEINS} stroke="#163d14" strokeWidth="0.9" fill="none" opacity="0.65" />
        </g>
        <g transform="translate(80 222) rotate(-18) scale(0.85)" filter="url(#leafLight)">
          <path d={LEAF_PATH} fill="url(#leafA)" />
          <path d={LEAF_VEINS} stroke="#163d14" strokeWidth="0.9" fill="none" opacity="0.65" />
        </g>

        {/* Sepals curling down under the bloom */}
        <path d="M112 112 C98 116 88 126 82 138 C94 130 104 124 118 120 Z" fill="url(#sepal)" />
        <path d="M130 112 C144 116 156 126 160 140 C148 130 138 124 124 120 Z" fill="url(#sepal)" />
        <path d="M118 114 C116 126 118 134 122 142 C124 132 126 124 126 114 Z" fill="url(#sepal)" />
        <ellipse cx="121" cy="115" rx="9" ry="5" fill="#2f6a28" />

        {/* ---- Bloom, back to front (slightly lopsided, like a real rose) ---- */}
        <g transform="rotate(-6 120 110)">
          {/* Back petals */}
          <g filter="url(#petalLight)">
            <path d="M66 86 C52 60 58 30 84 18 C92 16 98 20 100 26 C96 46 92 70 90 96 Z" fill="url(#pBack)" />
            <path d="M168 84 C182 62 180 32 156 16 C148 14 140 18 138 24 C142 46 146 70 148 96 Z" fill="url(#pBack)" />
            <path d="M86 36 C92 14 120 6 146 16 C150 26 150 34 148 42 C130 34 104 34 86 36 Z" fill="url(#pBack)" />
          </g>

          {/* Spiral centre, seen slightly from above */}
          <g filter="url(#petalLight)">
            <path d="M98 44 C104 30 136 28 144 42 C138 52 106 54 98 44 Z" fill="url(#pCore)" />
            <path d="M104 42 C110 32 132 32 136 42 C128 38 114 38 106 48 Z" fill="url(#pMid)" />
            <path d="M114 40 C120 34 130 36 130 42 C124 40 118 42 116 46 Z" fill="#4a0009" />
            <path d="M120 38 C124 36 127 38 126 41 C123 40 121 41 120 43 Z" fill="#2e0005" />
          </g>
          <path d="M104 42 C112 33 130 33 136 41" stroke="#d8384c" strokeWidth="0.9" fill="none" opacity="0.55" strokeLinecap="round" />

          {/* Petals wrapping the centre (overlapping, uneven) */}
          <g filter="url(#petalLight)">
            <path d="M80 64 C78 44 96 34 114 40 C106 52 106 74 116 104 C96 100 82 86 80 64 Z" fill="url(#pMid)" />
            <path d="M160 60 C164 42 148 32 128 36 C138 50 136 74 126 104 C146 100 158 82 160 60 Z" fill="url(#pMid)" />
            <path d="M118 50 C134 44 156 50 160 62 C156 86 140 104 122 108 C130 90 130 66 118 50 Z" fill="url(#pCore)" />
          </g>
          <g stroke="#2e0005" strokeWidth="0.6" fill="none" opacity="0.5">
            <path d="M114 40 C106 52 106 74 116 104" />
            <path d="M118 50 C130 66 130 90 122 108" />
          </g>

          {/* Deep shadow inside the cup */}
          <ellipse cx="120" cy="64" rx="36" ry="9" fill="#1a0003" opacity="0.75" filter="url(#softShadow)" />

          {/* Big front petal with a rolled-back top edge */}
          <g filter="url(#petalLight)">
            <path d="M78 70 C90 58 108 56 120 60 C132 56 150 58 162 70 C164 98 144 120 120 124 C96 120 76 98 78 70 Z" fill="url(#pFront)" />
          </g>
          <path d="M80 70 C92 61 110 60 120 63 C130 60 148 61 160 70 C150 66 132 66 120 68 C108 66 92 66 80 70 Z" fill="#d22c43" opacity="0.85" />
          {/* Fine vein lines on the front petal */}
          <g stroke="#3d0007" strokeWidth="0.55" fill="none" opacity="0.3" strokeLinecap="round">
            <path d="M120 122 C116 104 112 88 104 72" />
            <path d="M120 122 C120 104 120 88 120 70" />
            <path d="M120 122 C126 104 130 88 138 72" />
            <path d="M110 120 C102 106 94 92 88 76" />
            <path d="M130 120 C138 106 146 92 152 76" />
          </g>

          {/* Outer petals bending back to pointed tips */}
          <g filter="url(#petalLight)">
            <path d="M52 66 C44 78 48 98 66 112 C80 122 96 124 108 124 C90 112 80 96 80 74 C72 76 62 74 52 66 Z" fill="url(#pCurlL)" />
            <path d="M190 64 C196 80 190 100 172 112 C158 122 142 124 132 124 C150 112 160 96 160 74 C170 76 182 72 190 64 Z" fill="url(#pCurlR)" />
            <path d="M94 116 C104 128 136 130 148 116 C138 123 106 123 94 116 Z" fill="#5a000e" />
          </g>
          <path d="M52 66 C62 74 72 76 80 74" stroke="#d63a50" strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.6" />
          <path d="M190 64 C182 72 170 76 160 74" stroke="#d63a50" strokeWidth="1.1" fill="none" strokeLinecap="round" opacity="0.5" />
          <g stroke="#2e0005" strokeWidth="0.5" fill="none" opacity="0.3" strokeLinecap="round">
            <path d="M104 122 C84 112 66 98 58 76" />
            <path d="M136 122 C156 112 174 98 184 74" />
          </g>
        </g>
      </g>
    </svg>
  );
}
