import { NextResponse } from "next/server";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";
import { Project } from "@/models/Project";
import { Testimonial } from "@/models/Testimonial";
import { BlogPost } from "@/models/BlogPost";
import {
  SEED_BLOG_POSTS,
  SEED_PROJECTS,
  SEED_TESTIMONIALS,
} from "@/data/portfolio-seed";

export async function getPortfolioData() {
  if (!isMongoConfigured()) {
    return {
      source: "seed-fallback" as const,
      projects: SEED_PROJECTS.map((p, idx) => ({ ...p, id: `seed-p-${idx}` })),
      testimonials: SEED_TESTIMONIALS.map((t, idx) => ({
        ...t,
        id: `seed-t-${idx}`,
      })),
      blogPosts: SEED_BLOG_POSTS.map((b, idx) => ({
        ...b,
        id: `seed-b-${idx}`,
      })),
    };
  }

  try {
    await connectToDatabase();

    let [projects, testimonials, blogPosts] = await Promise.all([
      Project.find().sort({ order: 1 }).lean(),
      Testimonial.find().sort({ order: 1 }).lean(),
      BlogPost.find().sort({ order: 1 }).lean(),
    ]);

    if (projects.length === 0) {
      await Project.insertMany(SEED_PROJECTS);
      projects = await Project.find().sort({ order: 1 }).lean();
    }
    if (testimonials.length === 0) {
      await Testimonial.insertMany(SEED_TESTIMONIALS);
      testimonials = await Testimonial.find().sort({ order: 1 }).lean();
    }
    if (blogPosts.length === 0) {
      await BlogPost.insertMany(SEED_BLOG_POSTS);
      blogPosts = await BlogPost.find().sort({ order: 1 }).lean();
    }

    return {
      source: "mongodb" as const,
      projects: projects.map((p) => ({
        id: String(p._id),
        title: p.title,
        badge: p.badge,
        summary: p.summary,
        demoUrl: p.demoUrl,
        accentGradient: p.accentGradient,
        metrics: p.metrics,
        features: p.features,
        techStack: p.techStack,
        order: p.order,
      })),
      testimonials: testimonials.map((t) => ({
        id: String(t._id),
        name: t.name,
        role: t.role,
        company: t.company,
        quote: t.quote,
        rating: t.rating,
        order: t.order,
      })),
      blogPosts: blogPosts.map((b) => ({
        id: String(b._id),
        title: b.title,
        slug: b.slug,
        category: b.category,
        date: b.date,
        readTime: b.readTime,
        excerpt: b.excerpt,
        accentGradient: b.accentGradient,
        tags: b.tags,
        order: b.order,
      })),
    };
  } catch (error) {
    console.error("MongoDB read failed, using seed fallback:", error);
    return {
      source: "seed-fallback" as const,
      projects: SEED_PROJECTS.map((p, idx) => ({ ...p, id: `seed-p-${idx}` })),
      testimonials: SEED_TESTIMONIALS.map((t, idx) => ({
        ...t,
        id: `seed-t-${idx}`,
      })),
      blogPosts: SEED_BLOG_POSTS.map((b, idx) => ({
        ...b,
        id: `seed-b-${idx}`,
      })),
    };
  }
}

export async function GET() {
  const data = await getPortfolioData();
  return NextResponse.json(data);
}
