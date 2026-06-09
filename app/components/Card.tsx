"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

type CardProps = {
  title: string;
  summary: string;
  tags: string[];
  href?: string;
};

export default function Card({ title, summary, tags, href }: CardProps) {
  const content = (
    <>
      <div className="mb-3 flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold text-zinc-100">{title}</h3>
        {href ? (
          <ExternalLink className="size-4 text-zinc-400 transition group-hover:text-violet-300" />
        ) : null}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-zinc-300">{summary}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-violet-300/30 bg-violet-400/10 px-3 py-1 text-xs text-violet-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  if (!href) {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="group block rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur"
      >
        {content}
      </motion.div>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group block rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur"
    >
      {content}
    </motion.a>
  );
}
