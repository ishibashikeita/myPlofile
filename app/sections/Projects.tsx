"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="min-h-[calc(100svh-4rem)] bg-[#0d100e] px-5 py-10 text-[#f2f3ec] sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-7 flex items-end justify-between gap-5 border-b border-white/15 pb-5 sm:mb-10">
          <div>
            <p className="mb-4 font-mono text-[0.65rem] tracking-[0.22em] text-[#c7d878]">WORKS / 05</p>
            <h2 className="text-5xl font-semibold leading-none sm:text-7xl">Projects</h2>
          </div>
          <p className="max-w-[9rem] text-right text-xs leading-5 text-[#a9ada3] sm:max-w-xs sm:text-sm">
            企画から公開、改善まで手がけたもの。
          </p>
        </div>

        <ol>
          {projects.map((project, index) => (
            <motion.li
              key={project.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.48, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-white/15 first:border-t"
            >
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[2.8rem_1fr_1.5rem] items-start gap-3 py-6 sm:grid-cols-[5.5rem_1fr_2rem] sm:gap-6 sm:py-8"
              >
                <span className="pt-1 font-mono text-2xl text-[#c7d878]/70 transition-colors group-hover:text-[#c7d878] sm:text-4xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="mb-2 font-mono text-[0.6rem] tracking-[0.14em] text-[#a9ada3] sm:text-xs">
                    {project.tech.join(" / ")}
                  </p>
                  <h3 className="text-xl font-semibold leading-snug transition-colors group-hover:text-[#c7d878] sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-[#c9cbc2] sm:mt-3 sm:text-base sm:leading-7">
                    {project.summary}
                  </p>
                </div>
                <ArrowUpRight className="mt-1 size-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-6" />
              </a>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.section>
  );
}
