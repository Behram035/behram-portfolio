"use client";

import { Code2 } from "lucide-react";
import { TECH_CATEGORIES, TECH_STACK } from "@/data/portfolio-seed";

interface TechStackSectionProps {
  onOpenConsultation: () => void;
}

export function TechStackSection({ onOpenConsultation }: TechStackSectionProps) {
  return (
    <section className="py-20 sm:py-24 bg-[#f8fafc]/60 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <Code2 className="w-3.5 h-3.5" />
            Technologies
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Tech Stack &amp; Tools
          </h2>
          <p className="text-slate-600 text-base">
            Modern, battle-tested technologies I use to ship fast, scalable
            products.
          </p>
        </div>

        {/* 6-Column Category Summary Row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
          {TECH_CATEGORIES.map((cat) => (
            <div
              key={cat.label}
              className="bg-white rounded-2xl border border-slate-200 p-4 text-center shadow-sm"
            >
              <div className="text-2xl font-extrabold text-[#064e3b]">
                {cat.count}
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {cat.label}
              </div>
            </div>
          ))}
        </div>

        {/* 6-Column Grid of 17 Tech Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-14">
          {TECH_STACK.map((tech) => (
            <div
              key={tech.name}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-all"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${tech.bgTint} flex items-center justify-center mb-3`}
              >
                <span
                  className={`w-9 h-9 rounded-xl ${tech.badgeColor} text-white text-xs font-extrabold flex items-center justify-center shadow-sm`}
                >
                  {tech.initial}
                </span>
              </div>
              <div className="text-sm font-bold text-[#064e3b]">
                {tech.name}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                {tech.category}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#064e3b] to-[#022c22] p-8 sm:p-10 text-center text-white shadow-lg">
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">
            Ready to Build with Modern Tech?
          </h3>
          <p className="text-emerald-100/85 text-sm sm:text-base max-w-xl mx-auto mb-6">
            Not sure which stack fits your product? Let&apos;s design the ideal
            architecture together.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#064e3b] font-semibold text-sm hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            Let&apos;s Discuss Your Stack
          </button>
        </div>
      </div>
    </section>
  );
}
