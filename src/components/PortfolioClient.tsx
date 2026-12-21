"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type {
  BlogPostItem,
  ProjectItem,
  TestimonialItem,
} from "@/data/portfolio-seed";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PortfolioSection } from "./PortfolioSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ServicesSection } from "./ServicesSection";
import { ValuePropSection } from "./ValuePropSection";
import { AboutSection } from "./AboutSection";
import { TechStackSection } from "./TechStackSection";
import { BlogSection } from "./BlogSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { ConsultationModal } from "./ConsultationModal";

interface PortfolioClientProps {
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  blogPosts: BlogPostItem[];
}

export function PortfolioClient({
  projects,
  testimonials,
  blogPosts,
}: PortfolioClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);

  const openConsultation = () => setModalOpen(true);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar onOpenConsultation={openConsultation} />

      <main className="flex-1">
        <HeroSection onOpenConsultation={openConsultation} />
        <PortfolioSection
          projects={projects}
          onOpenConsultation={openConsultation}
        />
        <TestimonialsSection testimonials={testimonials} />
        <ServicesSection onOpenConsultation={openConsultation} />
        <ValuePropSection />
        <AboutSection />
        <TechStackSection onOpenConsultation={openConsultation} />
        {/* <BlogSection posts={blogPosts} onSelectPost={setActivePost} /> */}
        <ContactSection onOpenConsultation={openConsultation} />
      </main>

      <Footer onOpenConsultation={openConsultation} />

      <ConsultationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />

      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
            <div
              className={`bg-gradient-to-r ${activePost.accentGradient} p-6 text-white flex items-start justify-between gap-4`}
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-white text-[#064e3b] text-xs font-semibold mb-3">
                  {activePost.category}
                </span>
                <h3 className="text-xl font-bold leading-snug">
                  {activePost.title}
                </h3>
                <p className="text-xs text-emerald-100/80 mt-1.5">
                  {activePost.date} • {activePost.readTime}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="p-1.5 rounded-lg text-white/80 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm text-slate-600 leading-relaxed">
              <p className="font-medium text-slate-800">{activePost.excerpt}</p>
              <p>
                When building production SaaS platforms with Next.js App Router
                and MongoDB, keep your Mongoose connection cached globally across
                hot reloads and serverless invocations, index every queryable
                foreign key, and isolate business logic inside typed API route
                handlers.
              </p>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {activePost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setActivePost(null);
                    openConsultation();
                  }}
                  className="px-4 py-2 rounded-xl bg-[#064e3b] text-white text-xs font-semibold hover:bg-[#065f46] cursor-pointer"
                >
                  Discuss This Topic
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
