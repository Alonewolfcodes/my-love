import AnimatedBackground from "./components/AnimatedBackground";
import PhotoCarousel from "./components/PhotoCarousel";
import LoveLetter from "./components/LoveLetter";
import ButterflyDelivery from "./components/ButterflyDelivery";
import VisitCounter from "./components/VisitCounter";
import { PoemSides, PoemBelow } from "./components/PoemWhisper";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <AnimatedBackground />
      <VisitCounter />

      <section className="relative min-h-[100svh] flex flex-col justify-start sm:justify-center items-center gap-3 sm:gap-10 pt-5 sm:pt-16 pb-3">
        {/* Heading in the top-right corner */}
        <p className="topHeading">11-11</p>

        {/* The poem columns hang from the bottom edge of the carousel */}
        <div className="relative w-full">
          <PhotoCarousel />
          <PoemSides />
        </div>

        <a href="#letter" className="scrollHint" aria-label="Scroll down">
          <span className="scrollCapsule">
            <span className="scrollHeart">❤</span>
          </span>
          <span className="scrollText">there&apos;s more for you…</span>
        </a>
      </section>

      {/* Phones / narrow screens: the poem sits between carousel and letter */}
      <PoemBelow />

      <LoveLetter />

      <ButterflyDelivery />
    </main>
  );
}
