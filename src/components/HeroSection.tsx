"use client";

import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Mail,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface HeroSectionProps {
  onOpenConsultation: () => void;
}

const FLOATING_TECH = [
  { name: "TypeScript", dot: "bg-blue-400", pos: "top-16 left-[8%]", delay: "" },
  { name: "React", dot: "bg-cyan-400", pos: "top-32 right-[10%]", delay: "animate-float-delayed" },
  { name: "Bootstrap", dot: "bg-sky-400", pos: "top-[42%] left-[5%]", delay: "animate-float-delayed" },
  { name: "Tailwind", dot: "bg-teal-300", pos: "top-[24%] left-[20%]", delay: "" },
  { name: "C#", dot: "bg-amber-300", pos: "top-[40%] right-[7%]", delay: "" },
  { name: "ASP.NET", dot: "bg-white", pos: "top-[18%] right-[22%]", delay: "animate-float-delayed" },
  { name: "PostgreSQL", dot: "bg-indigo-300", pos: "bottom-28 left-[14%]", delay: "" },
  { name: "Node.js", dot: "bg-emerald-300", pos: "bottom-32 right-[15%]", delay: "animate-float-delayed" },
  { name: "MongoDB", dot: "bg-green-400", pos: "bottom-16 left-[28%]", delay: "" },
  { name: "Next.js", dot: "bg-white", pos: "top-[62%] right-[22%]", delay: "animate-float-delayed" },
  { name: "MySQL", dot: "bg-white", pos: "top-[52%] right-[2%]", delay: "animate-float-delayed" },
];

const HERO_SKILLS = [".NET", "React", "Next.js", "Node.js", "MongoDB"];

export function HeroSection({ onOpenConsultation }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#065f46] via-[#064e3b] to-[#022c22] text-white px-4 py-20">
      <div className="absolute inset-0 hero-grid-pattern pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-teal-300/10 blur-3xl pointer-events-none" />

      {/* Floating Tech Pills */}
      <div className="hidden lg:block">
        {FLOATING_TECH.map((tech) => (
          <div
            key={tech.name}
            className={`absolute ${tech.pos} ${tech.delay || "animate-float-slow"} flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-medium text-emerald-50 shadow-lg pointer-events-none select-none`}
          >
            <span className={`w-2 h-2 rounded-full ${tech.dot}`} />
            {tech.name}
          </div>
        ))}
      </div>

      {/* Center Content */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center">
        {/* Concentric Avatar */}
        <div className="relative mb-6">
          <div className="w-[152px] h-[152px] rounded-full p-1.5 bg-gradient-to-tr from-emerald-300/40 via-white/80 to-emerald-300/40 shadow-2xl">
            <div className="w-full h-full rounded-full p-1 bg-[#064e3b]">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-emerald-500 to-emerald-800 flex items-center justify-center border-2 border-white/90 text-4xl font-extrabold tracking-tight text-white select-none">
                BK
              </div>
            </div>
          </div>
          <span
            title="Available for new SaaS MVPs"
            className="absolute bottom-2 right-2 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#064e3b] shadow"
          />
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-3">
          Behram Khan
        </h1>

        <p className="text-lg sm:text-xl font-semibold text-emerald-100 mb-4">
          Full-Stack MERN &amp; .Net Developer
        </p>

        <p className="max-w-xl text-sm sm:text-base text-emerald-100/85 leading-relaxed mb-7">
          Building seamless web experiences with MERN & .NET. I specialize in crafting robust, scalable applications that drive real business value.
        </p>

        {/* 4 Skill Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          {HERO_SKILLS.map((skill) => (
            <span
              key={skill}
              className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 text-xs sm:text-sm font-medium text-white backdrop-blur-sm"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#064e3b] font-semibold text-sm sm:text-base shadow-lg hover:bg-emerald-50 transition-all cursor-pointer"
          >
            Let&apos;s Work Together
            <ChevronRight className="w-4 h-4" />
          </button>

          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/30 bg-white/5 hover:bg-white/15 text-white font-semibold text-sm sm:text-base backdrop-blur-sm transition-all"
          >
            View My Work
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Social Icon Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/behram035"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
          >
            <GitHubIcon className="w-6 h-6" />
          </a>
          <a
            href="https://linkedin.com/in/behram-khan-9338291ab"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
          >
            <LinkedInIcon className="w-6 h-6" />
          </a>
          <a
            href="mailto:behramkh035@gmail.com?subject=Let's%20Work%20Together%20-%20Portfolio%20Inquiry&body=Hi%20Behram,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.%0D%0A%0D%0A"
            aria-label="Email"
            className="w-10 h-10 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 flex items-center justify-center text-white transition-colors"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#portfolio"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[11px] font-semibold tracking-[0.2em] text-emerald-200/80 hover:text-white transition-colors"
      >
        <span>SCROLL</span>
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </a>
    </section>
  );
}
