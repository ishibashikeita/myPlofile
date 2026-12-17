"use client";

import { motion } from "framer-motion";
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
      className="min-h-[calc(100svh-4rem)] bg-[#0d100e] px-5 py-10 text-[#f2f3ec] sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-start justify-between gap-5 border-b border-white/15 pb-5">
          <div>
            <p className="mb-4 font-mono text-[0.65rem] tracking-[0.22em] text-[#c7d878]">SKILLS / 03</p>
            <h2 className="text-5xl font-semibold leading-[0.98] sm:text-7xl">Skills</h2>
          </div>
          <p className="max-w-xs pt-1 text-right text-sm leading-6 text-[#a9ada3]">
            アイデアをリリースまで運ぶための技術と道具。
          </p>
        </div>

        <div className="grid md:grid-cols-3">
          {groups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-white/15 py-6 md:border-r md:px-6 md:py-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xs font-semibold tracking-[0.18em]">{group.title}</h3>
                <span className="font-mono text-xs text-[#c7d878]">0{index + 1}</span>
              </div>
              <ul>
                {group.values.map((item, itemIndex) => (
                  <li
                    key={item}
                    className="flex items-center justify-between border-t border-white/15 py-3"
                  >
                    <span className="text-xl font-medium sm:text-2xl">{item}</span>
                    <span className="font-mono text-[0.65rem] text-[#858b7c]">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-[#a9ada3]">
          {skills.languages.slice(0, 3).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
          <span className="ml-auto font-mono tracking-[0.16em]">TECH STACK</span>
        </div>
      </div>
    </motion.section>
  );
}
