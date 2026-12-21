"use client";

import { ArrowUpRight, Mail, Rocket } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

interface FooterProps {
  onOpenConsultation: () => void;
}

export function Footer({ onOpenConsultation }: FooterProps) {
  return (
    <footer className="bg-[#0b1120] text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Top 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-800">
          {/* Left */}
          <div>
            <a href="#" className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-lg bg-[#064e3b] text-white flex items-center justify-center">
                <Rocket className="w-4 h-4" />
              </span>
              <span className="text-lg font-bold text-white">Behram Khan</span>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mb-5">
              Full Stack Developer (Node.js, Express.js, Next.js, PostgreSQL,
              MongoDB) based in Islamabad, Pakistan.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/behram035"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/behram-khan-9338291ab"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:behramkh035@gmail.com"
                aria-label="Email"
                className="w-9 h-9 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Middle: Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#portfolio"
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  Contact
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Book a Call
                </button>
              </li>
            </ul>
          </div>

          {/* Right: Live Projects & Profiles */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Profiles &amp; Live Work
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/behram035"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com/in/behram-khan-9338291ab"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 hover:text-emerald-400 transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-slate-400">
          <div>
            &copy; {new Date().getFullYear()} Behram Khan. All rights reserved.
          </div>
          <div>
            Full-Stack Web Applications built with{" "}
            <span className="text-emerald-400 font-semibold">
              Next.js, Node.js &amp; MongoDB 🚀
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
