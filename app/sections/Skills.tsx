"use client";

import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { skills } from "../data/profile";

const groups = [
  { title: "Language", values: skills.languages },
  { title: "Framework", values: skills.frameworks },
  { title: "Tool", values: skills.tools },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
    >
      <SectionTitle title="Skills" subtitle="Tech Stack" />

      <div className="grid gap-5 md:grid-cols-3">
        {groups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
          >
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-violet-200">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.values.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 px-3 py-1 text-sm text-zinc-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
