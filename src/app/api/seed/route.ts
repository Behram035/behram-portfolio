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

export async function POST() {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "MONGODB_URI is not configured. Add it to .env.local to seed MongoDB.",
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();

    await Promise.all([
      Project.deleteMany({}),
      Testimonial.deleteMany({}),
      BlogPost.deleteMany({}),
    ]);

    const [projects, testimonials, blogPosts] = await Promise.all([
      Project.insertMany(SEED_PROJECTS),
      Testimonial.insertMany(SEED_TESTIMONIALS),
      BlogPost.insertMany(SEED_BLOG_POSTS),
    ]);

    return NextResponse.json({
      ok: true,
      counts: {
        projects: projects.length,
        testimonials: testimonials.length,
        blogPosts: blogPosts.length,
      },
    });
  } catch (error) {
    console.error("Failed to seed database:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to seed MongoDB." },
      { status: 500 }
    );
  }
}
