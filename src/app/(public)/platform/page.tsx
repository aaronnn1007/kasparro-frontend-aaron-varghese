const PlatformPage = () => {
  return (
    <div className="py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">The Kasparro Platform</h1>
      <p className="text-lg text-muted-foreground text-center mb-12">Bridging the gap between marketing and product understanding.</p>

      {/* Audit Pipeline Flow */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-center">Audit Pipeline Flow</h2>
        <div className="flex justify-center items-center space-x-4 text-center">
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold text-xl">Input</h3>
            <p>Brand URLs, sitemaps, GSC data</p>
          </div>
          <div className="text-2xl">→</div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold text-xl">Modules</h3>
            <p>7-layer AI-SEO analysis</p>
          </div>
          <div className="text-2xl">→</div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-bold text-xl">Output</h3>
            <p>Actionable insights & scores</p>
          </div>
        </div>
      </section>

      {/* Data Consumption */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-center">What Data Kasparro Consumes</h2>
        <div className="max-w-2xl mx-auto">
          <ul className="list-disc list-inside space-y-2">
            <li>Your website content (crawled and parsed)</li>
            <li>Sitemaps and URL structure</li>
            <li>Google Search Console performance data</li>
            <li>Publicly available brand information</li>
            <li>Competitive landscape data</li>
          </ul>
        </div>
      </section>

      {/* Outputs */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6 text-center">What Outputs Brands Receive</h2>
        <div className="max-w-2xl mx-auto">
          <ul className="list-disc list-inside space-y-2">
            <li>An overall AI Visibility Score</li>
            <li>A Trust / E-E-A-T Score</li>
            <li>In-depth analysis across 7 core AI-SEO modules</li>
            <li>Actionable recommendations to improve your scores</li>
            <li>Competitive benchmarking</li>
          </ul>
        </div>
      </section>

      {/* How Kasparro Differs */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-center">How Kasparro Differs from Traditional SEO Tools</h2>
        <div className="max-w-2xl mx-auto">
          <p className="text-muted-foreground">
            Traditional tools like Ahrefs and SEMrush are built for a keyword-centric SERP world. They are excellent for what they do, but they are not designed to measure a brand's performance in the new landscape of AI-driven search and discovery. Kasparro is built from the ground up to analyze and optimize for the factors that matter in this new era, providing a forward-looking view of your brand's digital presence.
          </p>
        </div>
      </section>
    </div>
  );
};

export default PlatformPage;
