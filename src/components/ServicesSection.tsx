"use client";

import {
  BarChart3,
  CheckCircle2,
  Code2,
  Cpu,
  Plug,
  Rocket,
  Sparkles,
} from "lucide-react";
import { SERVICES_LIST } from "@/data/portfolio-seed";

interface ServicesSectionProps {
  onOpenConsultation: () => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Rocket,
  Sparkles,
  Code2,
  Plug,
  BarChart3,
  Cpu,
};

export function ServicesSection({ onOpenConsultation }: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 sm:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            What I Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Full-Stack Web &amp; API Services
          </h2>
          <p className="text-slate-600 text-base">
            End-to-end engineering for ERPs, role-based CMSs, e-commerce
            platforms, and RESTful APIs.
          </p>
        </div>

        {/* 3x2 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {SERVICES_LIST.map((service) => {
            const Icon = ICON_MAP[service.icon] ?? Rocket;
            return (
              <div
                key={service.id}
                className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                {service.badge && (
                  <span className="absolute top-5 right-5 px-3 py-1 rounded-full bg-[#dcfce7] text-[#15803d] text-xs font-semibold">
                    {service.badge}
                  </span>
                )}

                <div className="w-12 h-12 rounded-xl bg-[#064e3b] text-white flex items-center justify-center mb-5 shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg font-bold text-[#064e3b] mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <div className="text-[11px] font-bold tracking-wider uppercase text-slate-400 mb-3">
                    WHAT&apos;S INCLUDED:
                  </div>
                  <ul className="space-y-2">
                    {service.included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#064e3b] to-[#022c22] p-8 sm:p-10 text-center text-white shadow-lg">
          <h3 className="text-2xl sm:text-3xl font-bold mb-2">
            Need a Custom Solution?
          </h3>
          <p className="text-emerald-100/85 text-sm sm:text-base max-w-xl mx-auto mb-6">
            Book a free consultation to scope your ERP, CMS, e-commerce store,
            or custom REST API.
          </p>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-[#064e3b] font-semibold text-sm hover:bg-emerald-50 transition-colors cursor-pointer"
          >
            🚀 Schedule Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
