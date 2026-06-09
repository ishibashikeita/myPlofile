"use client";

import { motion } from "framer-motion";
import Card from "../components/Card";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45 }}
      className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8"
    >
      <SectionTitle title="Projects" subtitle="Works" />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card
            key={project.name}
            title={project.name}
            summary={project.summary}
            tags={project.tech}
            href={project.github}
          />
        ))}
      </div>
    </motion.section>
  );
}
