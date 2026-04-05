'use client';

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { ExternalLink } from 'lucide-react';
import { poppins } from "@/lib/fonts";
import { projects } from '@/lib/projects';
import Section from "@/components/layout/Section";
import { FadeInElement } from "@/components/animations/ContentAnimation";

interface ProjectCardProps {
  project: (typeof projects)[number];
  onCardClick: (id: string) => void;
}

const ProjectCard = ({ project, onCardClick }: ProjectCardProps) => {
  return (
    <motion.div
      key={project.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="h-full"
    >
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        onClick={() => onCardClick(project.id)}
        className="bg-surface-2 rounded-xl p-6 border border-fg-primary/10 hover:border-fg-primary/20 transition-all duration-150 h-full flex flex-col group relative overflow-hidden cursor-pointer"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-fg-primary/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="flex items-start justify-between mb-3 relative z-10">
          <div className="flex-1">
            <h4 className={`${poppins.className} text-lg font-semibold text-fg-primary mb-2 transition-colors`}>
              {project.title}
            </h4>
            <span className={`${poppins.className} text-xs text-fg-subtle uppercase tracking-wide`}>
              {project.year}
            </span>
          </div>
        </div>

        <p className={`${poppins.className} text-sm text-fg-muted leading-relaxed mb-4 flex-grow font-light relative z-10`}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4 relative z-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`${poppins.className} text-xs px-2.5 py-1 bg-fg-primary/5 border border-fg-primary/10 rounded-full text-fg-subtle hover:bg-fg-primary/10 hover:text-fg-muted transition-all`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2 mt-auto relative z-10">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className={`${poppins.className} flex items-center gap-1.5 px-3 py-2 bg-fg-primary/10 hover:bg-fg-primary/20 border border-fg-primary/20 rounded-lg transition-all text-xs text-fg-secondary hover:text-fg-primary font-medium`}
              aria-label={`Visit ${project.title}`}
            >
              <ExternalLink size={14} aria-hidden="true" />
              View
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

const AllProjects = () => {
  const router = useRouter();

  return (
    <Section className="py-6 md:py-8">
      <FadeInElement delay={0.5} className="mb-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-fg-primary/20"></div>
          <h3 className={`${poppins.className} text-xl md:text-2xl font-semibold text-fg-primary`}>
            All Projects
          </h3>
        </div>
      </FadeInElement>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-fr" aria-label="Project list">
        <AnimatePresence mode="sync">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onCardClick={(id) => router.push(`/projects/${id}`, { scroll: false })}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

export default AllProjects;
