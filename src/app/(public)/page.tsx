import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 text-center">
        <div className="container px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            AI-Native SEO & Brand Intelligence
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl text-muted-foreground mb-8">
            Kasparro is the first AI-native platform built for the new era of search. Understand your brand's visibility and trust in a world of AI-driven discovery.
          </p>
          <Button asChild>
            <Link href="/app/audit">Run AI-SEO Audit</Link>
          </Button>
        </div>
      </section>

      {/* Why AI-SEO Section */}
      <section className="w-full py-16 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
            Why AI-SEO is Not Traditional SEO
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">The Shift in Search</h3>
              <p className="text-muted-foreground">
                Traditional SEO focuses on keywords and backlinks for search engine results pages (SERPs). AI-SEO is about optimizing for discovery within AI models like ChatGPT, Gemini, and Perplexity. It's a shift from ranking on a list to becoming a trusted source of information for AI.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">What Matters Now</h3>
              <p className="text-muted-foreground">
                In the AI-first search era, factors like semantic relevance, E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness), content depth, and brand narrative are more critical than ever. Kasparro is built to measure and improve these new signals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Modules Section */}
      <section className="w-full py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            A Comprehensive AI-SEO Platform
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "AI Discoverability",
              "Semantic & Vector Search",
              "E-E-A-T & Trust Signals",
              "Content Quality & Depth",
              "Brand Perception & Narrative",
              "Competitive Landscape",
              "Technical SEO for AI",
            ].map((module) => (
              <div key={module} className="p-6 border rounded-lg">
                <h3 className="font-bold">{module}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Kasparro Works Section */}
      <section className="w-full py-16 md:py-24 bg-muted">
        <div className="container px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            How Kasparro Works
          </h2>
          <div className="flex justify-center">
            <p className="text-center max-w-2xl">A visual representation of the pipeline (Input Assembler → ContextPack → Audit Modules → Output Surfaces) would go here. For now, this text describes the flow.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
