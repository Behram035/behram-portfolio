"use client";

import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface ContactSectionProps {
  onOpenConsultation: () => void;
}

const CONTACT_CHANNELS = [
  {
    label: "EMAIL",
    value: "behramkh035@gmail.com",
    subtitle: "Direct inbox for project briefs",
    href: "mailto:behramkh035@gmail.com",
    icon: Mail,
  },
  {
    label: "WHATSAPP / PHONE",
    value: "+92 310 5619818",
    subtitle: "Islamabad, Pakistan • Fast response",
    href: "https://wa.me/923105619818",
    icon: MessageCircle,
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/behram-khan-9338291ab",
    subtitle: "Connect & view career milestones",
    href: "https://linkedin.com/in/behram-khan-9338291ab",
    icon: LinkedInIcon,
  },
  {
    label: "GITHUB",
    value: "github.com/behram035",
    subtitle: "Explore full-stack & MERN repositories",
    href: "https://github.com/behram035",
    icon: GitHubIcon,
  },
];

const WHY_POINTS = [
  "2 years of production Next.js, Node.js & MERN experience",
  "PostgreSQL, SQL Server & MongoDB database architecture",
  "JWT authentication, RBAC & Zod validation built-in",
  "Proven ERP, CMS, e-commerce & analytics delivery",
  "Direct collaboration from Islamabad, Pakistan",
];

const MINI_STATS = [
  { value: "2+ Years", label: "Experience" },
  { value: "7+", label: "Projects" },
  { value: "50+ Staff", label: "ERP Users" },
];

export function ContactSection({ onOpenConsultation }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-gradient-to-br from-[#065f46] via-[#064e3b] to-[#022c22] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-emerald-100 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Let&apos;s Build Together
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Ready to Launch Your Next Web App?
          </h2>
          <p className="text-emerald-100/85 text-base">
            Reach out via email, WhatsApp, or schedule a free consultation to
            discuss your ERP, CMS, e-commerce, or API project.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Get in Touch */}
          <div>
            <h3 className="text-xl font-bold text-white mb-5">Get in Touch</h3>
            <div className="space-y-4">
              {CONTACT_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <a
                    key={channel.label}
                    href={channel.href}
                    target={channel.href.startsWith("http") ? "_blank" : undefined}
                    rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all backdrop-blur-sm group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-emerald-200 group-hover:text-white shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold tracking-wider uppercase text-emerald-300">
                        {channel.label}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-white">
                        {channel.value}
                      </div>
                      <div className="text-xs text-emerald-100/75">
                        {channel.subtitle}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Why Work With Me + Mini Stats + CTA */}
          <div className="space-y-5">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
              <h3 className="text-lg font-bold text-white mb-4">
                🚀 Why Work With Behram Khan
              </h3>
              <div className="space-y-2.5">
                {WHY_POINTS.map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-emerald-50"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Mini Stat Cards */}
            <div className="grid grid-cols-3 gap-4">
              {MINI_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center backdrop-blur-sm"
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-emerald-200/80 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Schedule Free Consultation Card */}
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm">
              <h4 className="text-lg font-bold text-white mb-1.5">
                Let&apos;s Start Your Project
              </h4>
              <p className="text-sm text-emerald-100/80 mb-5">
                Share your requirements and get a clear timeline, architecture
                plan, and estimate.
              </p>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-emerald-50 text-[#064e3b] font-semibold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                Schedule Free Consultation
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Trust Pill Bar */}
        <div className="rounded-full bg-white/5 border border-white/15 px-6 py-3.5 backdrop-blur-sm flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-emerald-50">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            No Upfront Costs
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            Free Consultation
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300" />
            Response Within 24hrs
          </span>
        </div>
      </div>
    </section>
  );
}
