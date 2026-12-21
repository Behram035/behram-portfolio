"use client";

import { useEffect, useState } from "react";
import { Menu, Rocket, X } from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
}

export function Navbar({ onOpenConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "translate-y-0 opacity-100 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100"
          : "-translate-y-full opacity-0 pointer-events-none"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-lg bg-[#064e3b] text-white flex items-center justify-center shadow-sm group-hover:bg-[#065f46] transition-colors">
            <Rocket className="w-4 h-4" />
          </span>
          <span className="text-lg font-bold tracking-tight text-[#064e3b]">
            Behram Khan
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-[#064e3b] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenConsultation}
            className="px-4 py-2 rounded-lg bg-[#064e3b] hover:bg-[#065f46] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer"
          >
            Book a Call
          </button>
        </nav>

        <button
          type="button"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-[#064e3b] hover:bg-emerald-50 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-slate-700 hover:text-[#064e3b]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsultation();
            }}
            className="w-full py-2.5 rounded-lg bg-[#064e3b] text-white text-sm font-semibold cursor-pointer"
          >
            Book a Call
          </button>
        </div>
      )}
    </header>
  );
}
