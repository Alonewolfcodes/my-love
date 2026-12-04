"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useAnimate, useInView } from "framer-motion";
import Butterfly from "./Butterfly";

// ✏️ The text shown beside the photo once the butterfly lets go.
const NOTE = {
  title: "I love you ❤️",
  hindi: [
    "तेरी आँखों के सामने ये शहर कौन देखेगा?",
    "तू दरिया सी है, ये लहरें कौन देखेगा?",
    "तू ख़ूबसूरत से भी ज़्यादा ख़ूबसूरत है,",
    "तुझे देखने के बाद ताजमहल कौन देखेगा?",
  ],
  lines: [
    "I love you in a way that would worry a therapist and thrill a poet.",
  ],
};

const PHOTO = "/photos/pic1.jpeg";

// Thread from the photo's top-right corner up to the butterfly
const THREAD_TAUT = "M0 4 Q40 -6 84 -46";
const THREAD_DROPPED = "M0 4 Q4 30 2 64";

// The butterfly rests on the photo's top-LEFT corner. While carrying, it
// flies ahead of the photo's right edge, so its offset depends on the
// photo's width (measured when the animation starts).
const CARRY_AHEAD = 86; // px past the photo's right edge
const CARRY_Y = -50;
const carryX = (photoW: number) => photoW + CARRY_AHEAD;
const flightUpAndLand = (photoW: number) => {
  const cx = carryX(photoW);
  return {
    x: [cx, cx + 40, cx * 0.75, cx * 0.45, cx * 0.15, -12, 0],
    y: [CARRY_Y, -110, -190, -220, -150, -50, 0],
    rotate: [-10, 15, -5, -20, 10, 4, 0],
  };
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
  const [photoW, setPhotoW] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let cancelled = false;

    async function run() {
      await wait(150);
      if (cancelled) return;

      // Start just past the left edge (with room for the butterfly ahead of the photo)
      const train = trainRef.current!;
      const startX = -(train.offsetLeft + train.offsetWidth + CARRY_AHEAD + 90);

      // 1. Butterfly flies in from the left, pulling the photo by a thread
      setPhotoW(photoRef.current!.offsetWidth);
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

            {/* The butterfly: carries the photo, then flies up and lands on the top-left corner */}
            {phase !== "idle" && (
              <motion.div
                className="perchedButterfly"
                initial={{ x: carryX(photoW), y: CARRY_Y, rotate: -10 }}
                animate={
                  phase === "carry"
                    ? { x: carryX(photoW), y: [CARRY_Y, CARRY_Y - 4, CARRY_Y], rotate: [-10, -4, -10] }
                    : phase === "fly"
                      ? flightUpAndLand(photoW)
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
          {[
            { text: NOTE.title, className: "deliveryTextTitle" },
            ...NOTE.hindi.map((t) => ({ text: t, className: "deliveryTextHindi" })),
            ...NOTE.lines.map((t) => ({ text: t, className: "deliveryTextLine" })),
          ].map(({ text, className }, i) => (
            <motion.p
              key={i}
              className={className}
              lang={className === "deliveryTextHindi" ? "hi" : undefined}
              initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
              animate={
                released ? { opacity: 1, clipPath: "inset(0 0% 0 0)" } : {}
              }
              transition={{ delay: 0.6 + i * 0.5, duration: 1, ease: "easeOut" }}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
