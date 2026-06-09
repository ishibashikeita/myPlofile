"use client";

import { motion } from "framer-motion";
import { Link, Mail, Send } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import { profile } from "../data/profile";

const contacts = [
  { icon: Send, label: "X", href: profile.links.x },
  { icon: Link, label: "GitHub", href: profile.links.github },
  { icon: Mail, label: "Email", href: profile.links.email },
];

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
    >
      <SectionTitle title="Contact" subtitle="Get In Touch" />

      <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
        <p className="mb-6 text-sm leading-relaxed text-zinc-300">
          お仕事のご相談、カジュアル面談、技術的なディスカッションなど、お気軽にご連絡ください。
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <a
                key={contact.label}
                href={contact.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-zinc-900/60 px-4 py-3 transition hover:border-violet-300/40 hover:bg-zinc-900"
              >
                <Icon className="size-4 text-violet-300" />
                <span className="text-sm text-zinc-100">{contact.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
