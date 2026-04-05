import React from "react";
import Link from "next/link";
import { poppins } from "@/lib/fonts";
import { Mail, GraduationCap, Briefcase, ArrowRight } from "lucide-react";
import Section from "@/components/layout/Section";
import { FadeInElement } from "@/components/animations/ContentAnimation";
import { projects } from "@/lib/projects";

const workExperience = [
  {
    period: "Jun 2025 - Present",
    company: "QKUK",
    role: "Software Developer",
    description: "Developing a Patient Management System for QKUK",
    tech: "React (Vite), Node.js",
  },
];

const educationItems = [
  {
    title: "Kolegji AAB",
    subtitle: "Bachelor's in Software Engineering",
    period: "2023 - 2026",
    field: "Computer Science",
  },
];

const MoreInfo = () => {
  return (
    <Section className="py-6 md:py-8">
      <FadeInElement delay={0.9}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {/* Work */}
          <div className="bg-surface-2 rounded-2xl p-6 md:p-8">
            <h3
              className={`${poppins.className} text-xl md:text-2xl font-semibold text-fg-primary mb-6 md:mb-8`}
            >
              Work
            </h3>
            <div className="space-y-3" role="list" aria-label="Work experience">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className="relative p-3 md:p-4 rounded-lg border border-fg-primary/20 hover:shadow-lg hover:shadow-black/30 transition-all duration-300 group overflow-hidden"
                  role="listitem"
                >
                  <div className="flex items-start gap-3">
                    <Briefcase
                      size={18}
                      className="text-fg-muted mt-0.5 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={`${poppins.className} text-sm md:text-base font-medium text-fg-primary`}
                      >
                        {job.company}
                      </div>
                      <div
                        className={`${poppins.className} text-xs text-fg-secondary`}
                      >
                        {job.role}
                      </div>
                      <div
                        className={`${poppins.className} text-xs text-fg-muted mt-1`}
                      >
                        {job.period}
                      </div>
                      <p
                        className={`${poppins.className} text-xs text-fg-muted mt-1.5 leading-relaxed`}
                      >
                        {job.description}
                      </p>
                      <div
                        className={`${poppins.className} text-xs text-fg-subtle mt-1`}
                      >
                        {job.tech}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="bg-surface-2 rounded-2xl p-6 md:p-8">
            <h3
              className={`${poppins.className} text-xl md:text-2xl font-semibold text-fg-primary flex items-center gap-2 mb-6 md:mb-8`}
            >
              Education
            </h3>
            <div
              className="space-y-3"
              role="list"
              aria-label="Education and courses"
            >
              {educationItems.map((item, index) => (
                <div
                  key={index}
                  className="relative p-3 md:p-4 rounded-lg border border-fg-primary/20 hover:shadow-lg hover:shadow-black/30 transition-all duration-300 group overflow-hidden"
                  role="listitem"
                >
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      size={18}
                      className="text-fg-muted mt-0.5 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div
                        className={`${poppins.className} text-sm md:text-base font-medium text-fg-primary`}
                      >
                        {item.title}
                      </div>
                      <div
                        className={`${poppins.className} text-xs text-fg-secondary`}
                      >
                        {item.subtitle}
                      </div>
                      <div
                        className={`${poppins.className} text-xs text-fg-muted mt-1`}
                      >
                        {item.period}
                        {item.field ? ` · ${item.field}` : ""}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInElement>

      {/* Projects */}
      <FadeInElement delay={1.05}>
        <div className="mt-6 md:mt-8">
          <div className="bg-surface-2 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <h3 className={`${poppins.className} text-xl md:text-2xl font-semibold text-fg-primary`}>
                Projects
              </h3>
              <Link
                href="/projects"
                className={`${poppins.className} flex items-center gap-1.5 text-sm text-fg-muted hover:text-fg-primary transition-colors`}
              >
                View all projects
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {projects.slice(0, 2).map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="relative p-3 md:p-4 rounded-lg border border-fg-primary/20 hover:shadow-lg hover:shadow-black/30 transition-all duration-300 group overflow-hidden"
                >
                  <div>
                    <div className={`${poppins.className} text-sm md:text-base font-medium text-fg-primary`}>
                      {project.title}
                    </div>
                    <div className={`${poppins.className} text-xs text-fg-secondary mt-0.5`}>
                      {project.description}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className={`${poppins.className} text-xs px-2 py-0.5 bg-fg-primary/5 border border-fg-primary/10 rounded-full text-fg-subtle`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </FadeInElement>

      {/* Get in Touch */}
      <FadeInElement delay={1.2}>
        <div className="mt-6 md:mt-8">
          <div className="relative block bg-surface-2 rounded-2xl p-4 md:p-6 border border-fg-primary/20 hover:shadow-lg hover:shadow-black/30 transition-all duration-300 overflow-visible">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <span
                className={`${poppins.className} text-lg md:text-xl font-medium text-fg-primary`}
              >
                Get in Touch
              </span>
              <a
                href="mailto:anesapantina4@gmail.com"
                className="group relative w-full md:w-auto"
                aria-label="Send email to anesapantina4@gmail.com"
              >
                <div className="flex items-center justify-center gap-2 px-4 py-2 border border-fg-primary/40 rounded-lg bg-transparent min-w-[140px] md:min-w-[180px]">
                  <Mail size={20} className="text-fg-primary/70" />
                  <span
                    className={`${poppins.className} text-sm font-medium text-fg-primary`}
                  >
                    Mail me
                  </span>
                </div>
                <div className="hidden md:flex absolute inset-0 items-center justify-center gap-2 px-4 py-2 border border-fg-primary/60 rounded-lg bg-surface-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-[-8px] group-hover:translate-x-[-8px] transition-all duration-300 shadow-lg min-w-[180px]">
                  <Mail size={20} className="text-fg-primary" />
                  <span
                    className={`${poppins.className} text-sm font-medium text-fg-primary`}
                  >
                    anesapantina4@gmail.com
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </FadeInElement>
    </Section>
  );
};

export default MoreInfo;
