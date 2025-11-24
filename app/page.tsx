import Link from "next/link";
import Navbar from "@/components/navbar";
import ModernCard from "@/components/featureSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex flex-col justify-center text-center h-screen space-y-8">
          <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
            DeepSeer is a purpose-built tool for
            <span className="block text-gray-400 mt-2">
              detecting news bias and misinformation
            </span>
          </h2>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Meet the system for modern media literacy. Analyze bias, verify
            credibility, and understand narratives with AI.
          </p>

          <div className="flex gap-4 justify-center items-center">
            <Link
              href="/analyzer"
              className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition"
            >
              Start analyzing
            </Link>
            <Link
              href="/how-it-works"
              className="px-6 py-3 text-gray-300 hover:text-white transition flex items-center gap-2 group"
            >
              <span>New: AI Chat Assistant</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid md:grid-cols-3 gap-6 mt-24">
          <ModernCard
            title="Bias Detection"
            description="Multi-label classification identifies political slant, sensationalism, framing, and omission."
          />
          <ModernCard
            title="Highlighted Explanations"
            description="See exactly which sentences contribute to bias with AI-powered highlighting."
          />
          <ModernCard
            title="Neutral Rewrites"
            description="Get instant neutral versions of biased content while preserving facts."
          />
          <ModernCard
            title="Source Credibility"
            description="Evaluate sources based on historical accuracy and metadata analysis."
          />
          <ModernCard
            title="AI Chat Assistant"
            description="Ask questions about bias findings and get detailed explanations."
          />
          <ModernCard
            title="Fact-Check Links"
            description="Automatically link claims to verified fact-checks from trusted sources."
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center text-gray-500">
          <p>© 2025 DeepSeer. Built for transparent news analysis.</p>
        </div>
      </footer>
    </div>
  );
}
