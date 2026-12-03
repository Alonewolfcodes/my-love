import AnimatedBackground from "./components/AnimatedBackground";
import PhotoCarousel from "./components/PhotoCarousel";
import LoveLetter from "./components/LoveLetter";
import ButterflyDelivery from "./components/ButterflyDelivery";
import VisitCounter from "./components/VisitCounter";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <AnimatedBackground />
      <VisitCounter />

      <section className="relative min-h-[100svh] flex flex-col justify-start sm:justify-center items-center gap-3 sm:gap-10 pt-5 sm:pt-16 pb-3">
        <PhotoCarousel />

        <a href="#letter" className="scrollHint" aria-label="Scroll down">
          <span className="scrollCapsule">
            <span className="scrollHeart">❤</span>
          </span>
          <span className="scrollText">there&apos;s more for you…</span>
        </a>
      </section>

      <LoveLetter />

      <ButterflyDelivery />
    </main>
  );
}
