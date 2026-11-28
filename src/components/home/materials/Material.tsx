"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card } from "./Card";
import { archiveExperimentLink } from "@/components/navigation/sitemap";

export const Material = () => {
  return (
    <div className="pointer-events-auto relative flex flex-col m-auto w-full min-h-screen h-auto lg:h-screen overflow-hidden mb-24">
      <div className="relative flex flex-col justify-center h-full items-center">
        <p className="text-6xl md:text-8xl lg:text-9xl font-black uppercase my-16">
          CRAFT
        </p>

        <div className="grid grid-cols-6 gap-6 w-full max-w-7xl px-8">
          {materials.slice(0, 3).map((material, i) => (
            <motion.div
              key={`mat_top_${i}`}
              className="col-span-6 sm:col-span-2"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: false }}
            >
              <Card {...material} />
            </motion.div>
          ))}

          {materials.slice(3, 5).map((material, i) => (
            <motion.div
              key={`mat_bottom_${i}`}
              className={
                i === 0
                  ? "col-span-6 sm:col-span-4"
                  : "col-span-6 sm:col-span-2"
              }
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              viewport={{ once: false }}
            >
              <Card {...material} />
            </motion.div>
          ))}
        </div>
        <motion.a
          href="https://yanisa-archive.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="mt-12 inline-flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          viewport={{ once: false }}
        >
          View experiment projects
          <ArrowUpRight size={16} />
        </motion.a>
      </div>
    </div>
  );
};

const materials = [
  {
    title: "Hologram Business Card",
    src: "/video/materials/holocard.mp4",
    link: `${archiveExperimentLink}/6`,
  },
  {
    title: "3D Card with Custom Image",
    src: "/video/materials/card.mp4",
    link: `${archiveExperimentLink}/4`,
  },
  {
    title: "GSAP Scroll with 3D Model",
    src: "/video/materials/whale.mp4",
    link: `${archiveExperimentLink}/2`,
  },
  {
    title: "Infinite Zoom Space",
    src: "/video/materials/zoom-space.mp4",
    link: `${archiveExperimentLink}/3`,
  },
  {
    title: "Clear Texture with Text",
    src: "/video/materials/clear.mp4",
    link: `${archiveExperimentLink}/5`,
  },
];
