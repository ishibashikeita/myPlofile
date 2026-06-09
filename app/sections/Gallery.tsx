"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import { galleryImages } from "../data/profile";

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <motion.section
      id="gallery"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
    >
      <SectionTitle title="Gallery" subtitle="Profile Photos" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelected(image.src)}
            className="group relative overflow-hidden rounded-2xl border border-white/10"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-full border border-white/20 p-2 text-white"
              onClick={() => setSelected(null)}
              aria-label="close"
            >
              <X className="size-5" />
            </button>

            <div className="mx-auto flex h-full max-w-4xl items-center justify-center">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative h-[78vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={selected}
                  alt="選択中のプロフィール画像"
                  fill
                  className="rounded-xl object-contain"
                  sizes="90vw"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
