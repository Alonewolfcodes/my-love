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

      <section className="relative min-h-screen flex flex-col justify-center items-center gap-10 pt-16">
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
