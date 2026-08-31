"use client";

import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { profile } from "../data/profile";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
    >
      <SectionTitle title="About" subtitle="Self Introduction" />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-zinc-300 backdrop-blur">
          <div className="space-y-4">
            {profile.description.map((para, i) => (
              <p key={i} className="leading-relaxed">{para}</p>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold text-zinc-200">{profile.badge}</p>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-violet-200">
              専門領域
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.specialty.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-violet-300/30 bg-violet-400/10 px-3 py-1 text-sm text-violet-100"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-violet-200">
              強み
            </h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              {profile.strengths.map((item) => (
                <li key={item} className="list-inside list-disc marker:text-violet-300">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
