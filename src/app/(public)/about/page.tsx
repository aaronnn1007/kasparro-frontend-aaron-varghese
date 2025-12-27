const AboutPage = () => {
  return (
    <div className="py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">About Kasparro</h1>
      <p className="text-lg text-muted-foreground text-center mb-12">Built by founder-engineers for the AI-first era.</p>

      <div className="max-w-2xl mx-auto space-y-12">
        <section>
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground">
            To empower brands to thrive in the new era of AI-driven search and discovery. We believe that the future of brand building lies in becoming a trusted source of information for AI models, and we are building the tools to make that possible.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Our Product Philosophy</h2>
          <p className="text-muted-foreground">
            We are product-led and engineering-driven. We believe in building tools that are not only powerful but also intuitive and easy to use. We are committed to a first-principles approach, questioning assumptions and building for the future, not the past. We value clarity, correctness, and thoughtful design over feature bloat and visual noise.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-4">Our Vision for AI-First Search</h2>
          <p className="text-muted-foreground">
            The world is moving from a list of blue links to a conversational interface with AI. In this world, being a "source of truth" is the new SEO. Our vision is to be the platform that defines and measures this new form of digital authority, helping brands build lasting value in the age of AI.
          </p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
