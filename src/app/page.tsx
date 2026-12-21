import { Suspense } from "react";
import { getPortfolioData } from "@/app/api/portfolio/route";
import { PortfolioClient } from "@/components/PortfolioClient";

async function PortfolioLoader() {
  const { projects, testimonials, blogPosts } = await getPortfolioData();
  return (
    <PortfolioClient
      projects={projects}
      testimonials={testimonials}
      blogPosts={blogPosts}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#064e3b] flex items-center justify-center text-white text-sm font-medium">
          Loading portfolio...
        </div>
      }
    >
      <PortfolioLoader />
    </Suspense>
  );
}
