"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "../data/profile";

export default function Experience() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="min-h-[calc(100svh-4rem)] bg-[#0d100e] px-5 py-10 text-[#f2f3ec] sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-9 flex flex-col items-start gap-4 border-b border-white/15 pb-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-4 font-mono text-[0.65rem] tracking-[0.22em] text-[#c7d878]">CAREER / 04</p>
            <h2 className="text-5xl font-semibold leading-none sm:text-7xl">Experience</h2>
          </div>
          <p className="max-w-xs text-sm leading-6 text-[#a9ada3] sm:text-right">アプリ開発から新規事業、品質改善へ。</p>
        </div>

        <div className="relative">
          <div className="absolute bottom-5 left-[5.3rem] top-5 w-px bg-[#c7d878]/45 sm:left-[8.6rem]" />
          {experiences.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid grid-cols-[4.5rem_1fr] gap-5 border-b border-white/15 py-7 sm:grid-cols-[7.5rem_1fr] sm:gap-8 sm:py-9"
            >
              <div className="relative z-10">
                <span className="mb-3 block size-3 rounded-full border-2 border-[#0d100e] bg-[#c7d878] ring-1 ring-[#c7d878]" />
                <p className="font-mono text-[0.65rem] leading-5 text-[#a9ada3] sm:text-xs">{item.period}</p>
              </div>
              <div>
                <p className="mb-2 text-xs font-semibold tracking-[0.14em] text-[#c7d878]">{item.role}</p>
                <h3 className="text-xl font-medium leading-snug sm:text-2xl">
                  {item.link ? (
                    <a href={item.link} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 hover:text-[#c7d878]">
                      {item.title}
                      <ArrowUpRight className="size-4 opacity-50 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  ) : item.title}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-[#c9cbc2] sm:text-base">{item.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  {item.stack.map((tech) => (
                    <li key={tech} className="font-mono text-[0.65rem] tracking-wide text-[#a9ada3] sm:text-xs">{tech}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
