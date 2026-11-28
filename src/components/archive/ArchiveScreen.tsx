"use client";

import { useIsMobile } from "@/app-hooks/use-is-mobile";
import { ArchiveList } from "@/components/archive/ArchiveList";
import { Noise } from "@/components/effect/Noise";
import { Background } from "@/components/home/background/Background";
import { CopyrightFooter } from "@/components/navigation/footer";
import { Header } from "@/components/navigation/header";
import dynamic from "next/dynamic";

const StarField = dynamic(
  () => import("@/components/home/background/StarField"),
  { ssr: false }
);

export const ArchiveScreen = () => {
  const isMobile = useIsMobile();
  const enableHeavyFx = isMobile === false;

  return (
    <div className="scroll-smooth">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
        {enableHeavyFx && <StarField />}
        <Background />
        {enableHeavyFx && <Noise />}
      </div>
      <Header />
      <main className="relative z-10 mx-auto w-full max-w-screen-xl px-6 pb-16 pt-28 md:px-10 md:pt-32">
        <header className="mb-10 max-w-2xl">
          <h1 className="font-climate-crisis text-4xl uppercase leading-none md:text-6xl">
            Projects
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/65 md:text-lg">
            A list of the products and experiments I&apos;ve built, public and
            private. Open a repo from the name, or the live page from the link.
          </p>
        </header>
        <ArchiveList />
      </main>
      <div className="relative z-10">
        <CopyrightFooter />
      </div>
    </div>
  );
};
