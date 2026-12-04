"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";

// Two connected boxes that take turns:
//   Step 1: left/top box plays demon.mp4,     right/bottom box shows TEXT_1
//   Step 2: left/top box shows TEXT_2,        right/bottom box plays friends.mp4
// Then it loops back to step 1.
// Computers: boxes side by side, joined by a straight tube.
// Phones:    boxes stacked, joined by a bracket-shaped tube on the right.

// ✏️ TEXT_1 shows in the right/bottom box while the first reel (demon) plays.
//    TEXT_2 shows in the left/top box while the second reel (friends) plays.
const TEXT_1 = {
  title: "Your demon Salvatore… man, oof.",
  lines: [
    "But I've started having a crush on Elena too.",
    "I really want to watch this series,",
    "but like I told you —",
    "either I watch it with you, or I don't watch it at all.",
  ],
};
const TEXT_2 = {
  title: "This was the scene",
  lines: ["I was telling you to watch."],
};

const VIDEO_A = "/videos/demon.mp4"; // tall reel  (9:16) — left / top box
const VIDEO_B = "/videos/friends.mp4"; // square reel (1:1) — right / bottom box

type Step = 0 | 1;

export default function VideoDuo() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });

  const videoA = useRef<HTMLVideoElement>(null);
  const videoB = useRef<HTMLVideoElement>(null);

  const [step, setStep] = useState<Step>(0);
  const [muted, setMuted] = useState(true);

  // Play the active reel while the section is on screen; pause otherwise
  useEffect(() => {
    const active = step === 0 ? videoA.current : videoB.current;
    const idle = step === 0 ? videoB.current : videoA.current;
    idle?.pause();
    if (!active) return;
    if (inView) {
      active.play().catch(() => {
        // Autoplay with sound can be blocked — fall back to muted
        active.muted = true;
        setMuted(true);
        active.play().catch(() => {});
      });
    } else {
      active.pause();
    }
  }, [step, inView]);

  useEffect(() => {
    if (videoA.current) videoA.current.muted = muted;
    if (videoB.current) videoB.current.muted = muted;
  }, [muted]);

  function switchTo(next: Step) {
    const v = next === 0 ? videoA.current : videoB.current;
    if (v) v.currentTime = 0;
    setStep(next);
  }

  return (
    <section ref={sectionRef} className="duoSection">
      <div className="duo">
        {/* Left / top box */}
        <div className="duoBox duoBoxA">
          <video
            ref={videoA}
            className="duoVideo"
            src={VIDEO_A}
            muted={muted}
            playsInline
            preload="auto"
            onEnded={() => switchTo(1)}
            style={{ opacity: step === 0 ? 1 : 0 }}
          />
          <AnimatePresence>
            {step === 1 && <DuoText key="t2" text={TEXT_2} />}
          </AnimatePresence>
        </div>

        {/* Tube joining the boxes (a spark runs through it on every switch) */}
        <div className="duoLink" aria-hidden="true">
          <span key={step} className={`duoSpark ${step === 1 ? "toB" : "toA"}`} />
        </div>
        {/* Phones: bracket-shaped tube on the right (top arm, down, bottom arm) */}
        <div className="duoBracket" aria-hidden="true">
          <span className="duoTube armTop" />
          <span className="duoTube armDown" />
          <span className="duoTube armBottom" />
          <span key={step} className="duoBracketGlow" />
        </div>

        {/* Right / bottom box */}
        <div className="duoBox duoBoxB">
          <video
            ref={videoB}
            className="duoVideo"
            src={VIDEO_B}
            muted={muted}
            playsInline
            preload="auto"
            onEnded={() => switchTo(0)}
            style={{ opacity: step === 1 ? 1 : 0 }}
          />
          <AnimatePresence>
            {step === 0 && <DuoText key="t1" text={TEXT_1} />}
          </AnimatePresence>
        </div>
      </div>

      <button
        type="button"
        className="duoSound"
        onClick={() => setMuted((m) => !m)}
      >
        {muted ? "🔇 tap for sound" : "🔊 sound on"}
      </button>
    </section>
  );
}

function DuoText({ text }: { text: { title: string; lines: string[] } }) {
  return (
    <motion.div
      className="duoText"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <p className="duoTextTitle">{text.title}</p>
      {text.lines.map((line, i) => (
        <p key={i} className="duoTextLine">
          {line}
        </p>
      ))}
    </motion.div>
  );
}
