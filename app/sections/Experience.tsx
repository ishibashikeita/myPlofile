"use client";

import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { experiences } from "../data/profile";

export default function Experience() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
    >
      <SectionTitle title="Experience" subtitle="Career" />

      <div className="relative pl-6">
        <div className="absolute bottom-0 left-2 top-0 w-px bg-gradient-to-b from-violet-300/70 to-transparent" />
        <div className="space-y-8">
          {experiences.map((item) => (
            <div key={item.title} className="relative">
              <span className="absolute -left-[1.375rem] top-2 size-3 rounded-full bg-violet-300" />
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <p className="mb-1 text-xs text-zinc-400">{item.period}</p>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="transition hover:text-violet-200"
                    >
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="mt-1 text-sm text-violet-200">{item.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{item.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
