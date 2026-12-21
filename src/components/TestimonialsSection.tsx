"use client";

import { ArrowUpRight, Sparkles, Star, User } from "lucide-react";
import type { TestimonialItem } from "@/data/portfolio-seed";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

const STATS = [
  { value: "100%", label: "Client Satisfaction" },
  { value: "7+", label: "Production Systems" },
  { value: "2+ Years", label: "Full-Stack Experience" },
];

export function TestimonialsSection({
  testimonials,
}: TestimonialsSectionProps) {
  return (
    <section className="py-20 sm:py-24 bg-[#f8fafc]/60 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Trusted by Founders &amp; Teams
          </h2>
          <p className="text-slate-600 text-base">
            Real feedback from startup founders and product leaders I&apos;ve
            helped launch.
          </p>
        </div>

        {/* 2x2 Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="text-4xl leading-none font-serif text-slate-200 select-none">
                    &rdquo;
                  </span>
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  {item.quote}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#064e3b] text-white flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#064e3b]">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {item.role}, {item.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 3-Column Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-slate-200 p-6 text-center shadow-sm"
            >
              <div className="text-3xl font-extrabold text-[#064e3b] mb-1">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-slate-600">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Verified Reviews Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#064e3b] to-[#022c22] p-8 text-center text-white shadow-lg">
          <h3 className="text-xl sm:text-2xl font-bold mb-2">
            ⭐ Proven Delivery Across Teams &amp; Clients
          </h3>
          <p className="text-emerald-100/85 text-sm max-w-lg mx-auto mb-5">
            From 50+ staff internal ERPs to full-stack e-commerce and SaaS
            platforms built with clean code and RBAC security.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#064e3b] font-semibold text-sm hover:bg-emerald-50 transition-colors"
          >
            ☆ Let&apos;s Work Together
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
