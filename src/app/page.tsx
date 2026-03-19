import ScrollySection from "@/components/ScrollySection";
import Stats from "@/components/Stats";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Timeline from "@/components/Timeline";
import OpenSource from "@/components/OpenSource";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#080808]">
      {/* Hero — 500vh scroll-linked canvas + parallax text */}
      <ScrollySection />

      {/* Impact metrics with count-up animation */}
      <Stats />

      {/* DevOps tech stack with animated skill bars */}
      <TechStack />

      {/* Featured projects / case studies */}
      <Projects />

      {/* Career timeline */}
      <Timeline />

      {/* Open source repos */}
      <OpenSource />

      {/* CTA + contact footer */}
      <Footer />
    </main>
  );
}
