"use client";

import {
  Award,
  Check,
  Clock,
  Layers,
  LifeBuoy,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { VALUE_PROPS } from "@/data/portfolio-seed";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  MessageSquare,
  Clock,
  ShieldCheck,
  Layers,
  LifeBuoy,
  TrendingUp,
  Award,
};

const BOTTOM_STATS = [
  { value: "100%", label: "Client Satisfaction Rate" },
  { value: "50+ Staff", label: "Served on Production ERP" },
  { value: "B.S. SE", label: "Air University, Islamabad" },
];

export function ValuePropSection() {
  return (
    <section className="py-20 sm:py-24 bg-[#f8fafc]/60 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            What You Get
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Your Success is My Priority
          </h2>
          <p className="text-slate-600 text-base">
            Every engagement is structured around speed, reliability, and
            measurable founder outcomes.
          </p>
        </div>

        {/* 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {VALUE_PROPS.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? Zap;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-[#064e3b] text-white flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#064e3b] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  {item.description}
                </p>
                <div className="mt-auto">
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#15803d] text-[11px] font-semibold">
                    <Check className="w-3 h-3" />
                    {item.pill}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Commitment Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-[#064e3b] to-[#022c22] p-8 sm:p-10 text-white shadow-lg mb-10">
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-7">
            🎯 My Commitment to Your Success
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-7">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-base font-bold text-white mb-2">
                Founder-First Mindset
              </h4>
              <p className="text-sm text-emerald-100/85 leading-relaxed">
                I help you cut unnecessary scope, ship the highest-impact
                features first, and validate with paying customers without
                burning runway.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-base font-bold text-white mb-2">
                Results-Driven Development
              </h4>
              <p className="text-sm text-emerald-100/85 leading-relaxed">
                Clean MERN &amp; Next.js architecture engineered for Core Web
                Vitals, security, and seamless handoff as your team scales.
              </p>
            </div>
          </div>

          <p className="text-center text-sm sm:text-base italic text-emerald-100/90 max-w-2xl mx-auto">
            &ldquo;Your success is my success. I don&apos;t just write code—I
            build the reliable backend and frontend foundation your business
            needs to scale.&rdquo; —{" "}
            <span className="font-semibold not-italic text-white">
              Behram Khan
            </span>
          </p>
        </div>

        {/* 3-Column Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {BOTTOM_STATS.map((stat) => (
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
      </div>
    </section>
  );
}
