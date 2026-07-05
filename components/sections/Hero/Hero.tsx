import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <HeroBackground />
      <HeroContent />
    </section>
  );
}