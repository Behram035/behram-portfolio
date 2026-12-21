"use client";

import { BookOpen, Calendar, ChevronRight, Clock } from "lucide-react";
import type { BlogPostItem } from "@/data/portfolio-seed";

interface BlogSectionProps {
  posts: BlogPostItem[];
  onSelectPost?: (post: BlogPostItem) => void;
}

export function BlogSection({ posts, onSelectPost }: BlogSectionProps) {
  return (
    <section id="blog" className="py-20 sm:py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ecfdf5] text-[#064e3b] text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            Latest Insights
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#064e3b] mb-3">
            Technical Insights &amp; Best Practices
          </h2>
          <p className="text-slate-600 text-base">
            Deep dives into Next.js, MERN architecture, and shipping AI-powered
            SaaS products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
            >
              <div
                className={`relative h-44 bg-gradient-to-br ${post.accentGradient} p-5 flex items-start`}
              >
                <span className="px-3 py-1 rounded-full bg-white text-[#064e3b] text-xs font-semibold shadow-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#064e3b] mb-2 leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <div className="mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPost?.(post)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#064e3b] hover:text-emerald-700 transition-colors cursor-pointer"
                  >
                    Read Article
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
