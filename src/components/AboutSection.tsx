"use client";

import { Code2, Database, Rocket, ShieldCheck, Sparkles } from "lucide-react";

const BIO_PILLS = [
  "ASP.NET Core & Web API",
  "Next.js & MERN",
  "SQL Server & PostgreSQL",
  "EF Core & ADO.NET",
  "JWT & RBAC",
];

const ABOUT_STATS = [
  { value: "2+ Years", label: "Full-Stack Experience" },
  { value: "8+", label: "Production Projects" },
  { value: "50+ Staff", label: "ERP Users Served" },
  { value: "B.S. SE", label: "Air University, Islamabad" },
];

const EXPERTISE = [
  {
    title: ".NET & Node.js Backends",
    subtitle: "ASP.NET Core, Web API, MVC, Razor, Express",
    icon: ShieldCheck,
    boxClass: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    title: "Databases & Data Access",
    subtitle: "SQL Server, MySQL, PostgreSQL, EF Core, ADO.NET",
    icon: Database,
    boxClass: "bg-purple-50 text-purple-600 border-purple-100",
  },
  {
    title: "Modern Frontend UI",
    subtitle: "Next.js, React, jQuery, Bootstrap, Tailwind",
    icon: Code2,
    boxClass: "bg-emerald-50 text-emerald-700 border-emerald-100",
  },
  {
    title: "ERP, Portals & E-Commerce",
    subtitle: "Freelance, Immentia SMC & Friendsware",
    icon: Rocket,
    boxClass: "bg-orange-50 text-orange-600 border-orange-100",
  },
];

const EXPERIENCE_CARDS = [
  {
    title: "Freelance Full-Stack Developer",
    description:
      "Self-employed, Islamabad (June 2026 – Present). Built ERP & Project Tracker, Corporate Website & Admin CMS, and Nawab Shoe Store.",
  },
  {
    title: "Junior .NET Developer — Immentia SMC",
    description:
      "Sep 2025 – May 2026. Developed web apps with ASP.NET Core, .NET Core Web API, MVC, Razor Pages, EF Core, ADO.NET, JavaScript, jQuery, Bootstrap & MySQL.",
  },
  {
    title: "Junior Full Stack Developer — Friendsware Solutions",
    description:
      "Dec 2024 – July 2025. Built and maintained ASP.NET Core, Web API, EF Core, MVC & Razor Pages apps with JS, jQuery, Bootstrap, Tailwind, MySQL & PostgreSQL.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Full Stack Developer | Node.js | Express.js
          </h2>
          <p className="text-slate-600 text-base">
            Based in Islamabad, Pakistan • B.S. in Software Engineering, Air
            University (2019 – 2024).
          </p>
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-14">
          {/* Left Bio */}
          <div>
            <h3 className="text-2xl font-bold text-[#064e3b] mb-5">
              Building Reliable Full-Stack Web Applications
            </h3>
            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed mb-7">
              <p>
                I&apos;m <strong className="text-[#064e3b]">Behram Khan</strong>,
                a Full-Stack Developer with{" "}
                <strong className="text-[#064e3b]">2 years of experience</strong>{" "}
                building and deploying production web applications from
                Islamabad, Pakistan.
              </p>
              <p>
                Skilled in{" "}
                <strong className="text-[#064e3b]">
                  Node.js, Express.js, REST APIs, PostgreSQL, MongoDB, and SQL
                </strong>
                , I specialize in CRUD operations, JWT authentication, and
                role-based access control (RBAC) with Zod validation.
              </p>
              <p>
                I have delivered end-to-end{" "}
                <strong className="text-[#064e3b]">
                  ERP, CMS, e-commerce, and document-processing applications
                </strong>
                —including an internal ERP serving 50+ staff, a corporate Admin
                CMS, and a full-stack e-commerce store.
              </p>
              <p>
                I hold a{" "}
                <strong className="text-[#064e3b]">
                  Bachelor of Science in Software Engineering
                </strong>{" "}
                from Air University, Islamabad (Sep 2019 – Feb 2024).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {BIO_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Stats + Core Expertise */}
          <div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {ABOUT_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-50/70 rounded-2xl border border-slate-200 p-5 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#064e3b] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-slate-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <h4 className="text-lg font-bold text-[#064e3b] mb-4">
              Core Expertise
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EXPERTISE.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-4 flex items-start gap-3.5 shadow-sm"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.boxClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#064e3b]">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Experience Timeline Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-[#064e3b] to-[#022c22] p-8 sm:p-10 text-white shadow-lg">
          <h3 className="text-xl sm:text-2xl font-bold text-center mb-7">
            Professional Experience
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EXPERIENCE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 backdrop-blur-sm"
              >
                <h4 className="text-base font-bold text-white mb-2">
                  {card.title}
                </h4>
                <p className="text-sm text-emerald-100/85 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
