"use client";
import { useIsMobile } from "@/app-hooks/use-is-mobile";
import { Footer } from "@/components/home/Footer";
import { ScrollFadeIn } from "../ScrollFadeIn";
import dynamic from "next/dynamic";
import { MobileLanding } from "./MobileLanding";

const Chrome = dynamic(() => import("../effect/Chrome"), { ssr: false });

export default function Home() {
  const isMobile = useIsMobile();
  const showChrome = isMobile === false;

  return (
    <>
      <MobileLanding />
      <div className="hidden md:contents">
        <ScrollFadeIn aboveFold>
          <div className="absolute inset-0 m-auto flex flex-col justify-center pointer-events-none">
            <div className="h-auto w-fit">
              {showChrome ? (
                <Chrome lines={["Yanisa", "Poongthaisong"]} />
              ) : (
                <div className="px-6">
                  <h1 className="font-climate-crisis text-5xl leading-tight uppercase">
                    Yanisa
                  </h1>
                </div>
              )}
            </div>
          </div>
      
        </ScrollFadeIn>
      </div>
    </>
  );
}
