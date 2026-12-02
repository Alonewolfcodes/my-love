"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useAnimate, useInView } from "framer-motion";
import Butterfly from "./Butterfly";

// ✏️ Replace this placeholder text with the real content.
const NOTE = {
  title: "Special delivery 🦋",
  lines: [
    "This little one brought you a memory.",
    "Placeholder line two — write something sweet here.",
    "Placeholder line three — one more line from the heart.",
  ],
};

const PHOTO = "/photos/pic1.jpeg";

// Thread from the photo's top-right corner up to the butterfly
const THREAD_TAUT = "M0 4 Q40 -6 84 -46";
const THREAD_DROPPED = "M0 4 Q4 30 2 64";

// Butterfly position relative to its resting spot on the corner
const CARRY = { x: 90, y: -50 };
const FLIGHT_UP_AND_LAND = {
  x: [90, 130, 150, 110, 40, 10, 0],
  y: [-50, -100, -170, -200, -130, -40, 0],
  rotate: [-10, 15, -5, -20, 10, 4, 0],
};

type Phase = "idle" | "carry" | "fly" | "rest";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function ButterflyDelivery() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.6 });

  const [scope, animate] = useAnimate();
  const trainRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    async function run() {
      await wait(150);
      if (cancelled) return;

      // Start just past the left edge (with room for the butterfly ahead of the photo)
      const train = trainRef.current!;
      const startX = -(train.offsetLeft + train.offsetWidth + CARRY.x + 80);

      // 1. Butterfly flies in from the left, pulling the photo by a thread
      setPhase("carry");
      animate(
        photoRef.current!,
        { rotate: [-8, -3, -7, -4, -6, -4] },
        { duration: 2.8, ease: "easeInOut" }
      );
      await animate(
        train,
        { x: [startX, 0] },
        { duration: 2.8, ease: [0.3, 0.1, 0.4, 1] }
      );
      if (cancelled) return;

      // 2. Lets go of the thread, flies up, then lands on the corner
      await wait(400);
      if (cancelled) return;
      setPhase("fly");
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [inView, animate]);

  const released = phase === "fly" || phase === "rest";

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center py-24 overflow-x-clip"
    >
      <div ref={scope} className="deliveryStage">
        <div
          ref={trainRef}
          className="deliveryTrain"
          style={{ transform: "translateX(-200vw)" }}
        >
          <div ref={photoRef} className="polaroid">
            <div className="polaroidImage">
              <Image src={PHOTO} alt="" fill sizes="300px" className="object-cover" />
            </div>

            {/* Thread tied to the top-right corner */}
            {phase !== "idle" && (
              <svg className="thread" width="1" height="1">
                <motion.path
                  initial={{ d: THREAD_TAUT }}
                  animate={{
                    d: released ? THREAD_DROPPED : THREAD_TAUT,
                    opacity: released ? [1, 1, 0] : 1,
                  }}
                  transition={{ duration: released ? 1.6 : 0, ease: "easeIn" }}
                  fill="none"
                  stroke="#fbcfe8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}

            {/* The butterfly: carries the photo, then flies up and lands here */}
            {phase !== "idle" && (
              <motion.div
                className="perchedButterfly"
                initial={{ x: CARRY.x, y: CARRY.y, rotate: -10 }}
                animate={
                  phase === "carry"
                    ? { x: CARRY.x, y: [CARRY.y, CARRY.y - 4, CARRY.y], rotate: [-10, -4, -10] }
                    : phase === "fly"
                      ? FLIGHT_UP_AND_LAND
                      : { x: 0, y: 0, rotate: 0 }
                }
                transition={
                  phase === "carry"
                    ? { duration: 0.8, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 4.5, ease: "easeInOut" }
                }
                onAnimationComplete={() => {
                  if (phase === "fly") setPhase("rest");
                }}
              >
                <Butterfly fluttering={phase !== "rest"} />
              </motion.div>
            )}
          </div>
        </div>

        {/* Text that appears once the butterfly lets go */}
        <div className="deliveryText">
          {[NOTE.title, ...NOTE.lines].map((line, i) => (
            <motion.p
              key={i}
              className={i === 0 ? "deliveryTextTitle" : "deliveryTextLine"}
              initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
              animate={
                released ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}
              }
              transition={{ delay: 0.6 + i * 0.5, duration: 1, ease: "easeOut" }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
