"use client";

import { ArrowUpRight, CheckCircle2, Rocket, Sparkles } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio-seed";

interface PortfolioSectionProps {
  projects: ProjectItem[];
  onOpenConsultation: () => void;
}

export function PortfolioSection({
  projects,
  onOpenConsultation,
}: PortfolioSectionProps) {
  return (
    <section id="portfolio" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Featured Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Production Web Apps &amp; Platforms
          </h2>
          <p className="text-slate-600 text-base">
            ERP systems, role-based CMSs, e-commerce stores, and telemetry
            dashboards built with Node.js, Next.js, PostgreSQL, and MongoDB.
          </p>
        </div>

        {/* 7 Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              {/* Card Thumbnail with Hover Overlay */}
              <div
                className={`relative h-48 bg-gradient-to-br ${project.accentGradient} p-5 flex flex-col justify-between overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white text-[#064e3b] text-xs font-semibold shadow-sm">
                    {project.badge}
                  </span>
                </div>

                {/* Stylized UI Preview Mockup */}
                <div className="mt-4 rounded-t-xl bg-white/10 backdrop-blur-sm border border-white/15 p-3 text-white/90">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span className="w-2 h-2 rounded-full bg-amber-300" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="ml-2 h-2 w-24 rounded bg-white/20" />
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-3/4 rounded bg-white/25" />
                    <div className="h-2 w-1/2 rounded bg-white/15" />
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#022c22]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <a
                    href={project.demoUrl}
                    target={project.demoUrl.startsWith("http") ? "_blank" : undefined}
                    rel={project.demoUrl.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-[#064e3b] font-semibold text-sm shadow-lg hover:bg-emerald-50 transition-colors"
                  >
                    View Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-[#064e3b] mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  {project.summary}
                </p>

                {/* 3-Column Mini-Metric Boxes */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-center"
                    >
                      <div className="text-[11px] font-medium text-slate-500">
                        {metric.label}
                      </div>
                      <div className="text-xs font-bold text-[#064e3b] mt-0.5">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* What I Built */}
                <div className="mb-5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-slate-500 mb-2.5">
                    <Rocket className="w-3.5 h-3.5 text-[#064e3b]" />
                    WHAT I BUILT
                  </div>
                  <ul className="space-y-1.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-2">
                    TECH STACK
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-[#ecfdf5] text-[#064e3b] text-[11px] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#064e3b] to-[#022c22] p-8 sm:p-10 text-center text-white shadow-lg">
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">
            Ready to Build Your Next Web Platform?
          </h3>
          <p className="text-emerald-100/85 text-sm sm:text-base max-w-xl mx-auto mb-6">
            Let&apos;s turn your requirements into a secure, scalable
            application with clean REST APIs and modern UI.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#064e3b] font-semibold text-sm hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            Start Your Project
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
