"use client";

import { useRef } from "react";
import ScrollyCanvas from "./ScrollyCanvas";
import Overlay from "./Overlay";

export default function ScrollySection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "500vh" }}
    >
      {/* Sticky container for both canvas and text */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <ScrollyCanvas sectionRef={sectionRef} />
        <Overlay sectionRef={sectionRef} />
      </div>
    </section>
  );
}
