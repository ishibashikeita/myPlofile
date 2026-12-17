"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { profile } from "../data/profile";

function XBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.26l-4.9-6.62L6.2 22H3.1l7.25-8.29L.8 2h6.42l4.42 5.97L18.9 2Zm-1.1 18h1.73L5.14 3.9H3.28L17.8 20Z" />
    </svg>
  );
}

function GitHubBrandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.72-4.04-1.42-4.04-1.42-.55-1.37-1.33-1.73-1.33-1.73-1.09-.74.09-.72.09-.72 1.2.09 1.84 1.22 1.84 1.22 1.07 1.8 2.8 1.28 3.48.98.11-.76.42-1.28.76-1.57-2.67-.3-5.47-1.31-5.47-5.86 0-1.3.47-2.36 1.23-3.2-.13-.3-.53-1.53.12-3.18 0 0 1-.32 3.3 1.22a11.6 11.6 0 0 1 6 0c2.29-1.54 3.3-1.22 3.3-1.22.65 1.65.25 2.88.12 3.18.77.84 1.23 1.9 1.23 3.2 0 4.56-2.8 5.56-5.48 5.86.43.37.82 1.09.82 2.21v3.28c0 .32.21.69.82.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export default function Hero() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(168,190,88,0.16),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(191,111,58,0.15),transparent_35%)]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-5 px-5 sm:px-8 md:grid-cols-[1.2fr_1fr] md:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 pr-24 md:pr-0"
        >
          <a
            href="https://www.stream.co.jp/"
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm font-medium text-zinc-300 transition hover:text-lime-200"
          >
            株式会社Jストリーム
          </a>
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>
          <div className="flex items-center gap-3">
            <a
              href={profile.links.x}
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="rounded-full border border-white/20 p-2 text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-200"
            >
              <XBrandIcon />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-white/20 p-2 text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-200"
            >
              <GitHubBrandIcon />
            </a>
            <a
              href={profile.links.email}
              aria-label="Email"
              className="rounded-full border border-white/20 p-2 text-zinc-200 transition hover:border-lime-300/60 hover:text-lime-200"
            >
              <Mail className="size-4" />
            </a>
          </div>
          <p className="text-xl font-medium text-lime-200 sm:text-2xl">{profile.role}</p>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {profile.shortIntro}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="absolute right-5 top-16 z-10 w-24 rounded-2xl border border-white/10 bg-white/5 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur sm:right-8 sm:w-28 md:relative md:right-auto md:top-auto md:mx-auto md:w-full md:max-w-sm md:rounded-3xl md:p-3"
        >
          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            aria-label="プロフィール画像を切り替える"
            className="relative block w-full cursor-pointer"
          >
            <motion.div
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="relative aspect-square rounded-xl md:aspect-[4/5] md:rounded-2xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                className="absolute inset-0 overflow-hidden rounded-xl md:rounded-2xl"
                style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
              >
                <Image
                  src="/images/profile1.jpg"
                  alt="プロフィールメイン写真"
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-cover"
                />
              </div>

              <div
                className="absolute inset-0 overflow-hidden rounded-xl md:rounded-2xl"
                style={{
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >
                <Image
                  src="/images/profile2.jpg"
                  alt="プロフィールサブ写真"
                  fill
                  sizes="(max-width: 768px) 90vw, 420px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
