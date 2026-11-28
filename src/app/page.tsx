"use client";
import { useIsMobile } from "@/app-hooks/use-is-mobile";
import { Noise } from "@/components/effect/Noise";
import { Background } from "@/components/home/background/Background";
import { FeaturedWorks } from "@/components/home/featured-works/FeaturedWorks";
import Home from "@/components/home/Home";
import { Material } from "@/components/home/materials/Material";
import { Certificates } from "@/components/home/certificates/Certificates";
import { Overview } from "@/components/home/my-space/Overview";
import { CopyrightFooter } from "@/components/navigation/footer";
import { Header } from "@/components/navigation/header";

import { Leva } from "leva";
import dynamic from "next/dynamic";

const StarField = dynamic(
  () => import("@/components/home/background/StarField"),
  {
    ssr: false,
  },
);

export default function HomePage() {
  const isMobile = useIsMobile();
  const enableHeavyFx = isMobile === false;

  return (
    <div className="scroll-smooth">
      <Leva collapsed hidden={true} />

      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden>
        {enableHeavyFx && <StarField />}
        <Background />
        {enableHeavyFx && <Noise />}
      </div>

      <Header />

      <div className="relative z-10 lg:flex lg:flex-col lg:h-auto lg:w-screen lg:items-center lg:justify-center">
        <Home />
        <Certificates />
        {/* <Overview /> */}
        <FeaturedWorks />
        <Material />
        <CopyrightFooter />
      </div>
    </div>
  );
}
