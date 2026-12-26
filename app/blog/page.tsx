import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog & Insights | Tech & Business in Qatar | One Smart Biz",
  description:
    "Expert articles on web development, video production, SEO, and AI automation for modern businesses in Qatar and the GCC region.",
  keywords:
    "qatar business blog, digital marketing qatar, technology doha, web development tips, ai automation qatar",
  alternates: {
    canonical: "https://www.onesmartbiz.pro/blog",
  },
  openGraph: {
    title: "Blog & Insights | Tech & Business in Qatar | One Smart Biz",
    description:
      "Expert articles on web development, video production, SEO, and AI automation for modern businesses in Qatar and the GCC region.",
    url: "https://www.onesmartbiz.pro/blog",
    siteName: "One Smart Biz",
    locale: "en_QA",
    type: "website",
    images: [
      {
        url: "https://iili.io/qN7uhLF.png",
        width: 1200,
        height: 630,
        alt: "One Smart Biz Blog and Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Insights | Tech & Business in Qatar | One Smart Biz",
    description:
      "Expert articles on web development, video production, SEO, and AI automation for modern businesses in Qatar.",
    images: ["https://iili.io/qN7uhLF.png"],
  },
};

const posts = [
  {
    slug: "web-development-doha-guide-2026",
    title: "Web Development in Doha: The Complete 2026 Guide for Qatar Businesses",
    excerpt: "Everything you need to know about building a high-performance website in Doha, Qatar. Costs, technologies, timelines, and how to choose the right partner.",
    date: "2026-04-01",
    category: "Web Development",
  },
  {
    slug: "video-production-qatar-social-media",
    title: "Video Production in Qatar: How to Create Content That Goes Viral on Social Media",
    excerpt: "How Qatar businesses are using professional video production and VFX to dominate social media. Costs, formats, and proven strategies.",
    date: "2026-04-01",
    category: "Multimedia",
  },
  {
    slug: "start-business-qatar-step-by-step",
    title: "How to Start a Business in Qatar: Step-by-Step Guide (2026)",
    excerpt: "Complete guide to starting a business in Qatar. Company registration, licensing, office setup, and everything you need to launch.",
    date: "2026-04-01",
    category: "Business",
  },
  {
    slug: "seo-company-qatar-what-to-look-for",
    title: "How to Choose an SEO Company in Qatar: 7 Questions to Ask Before Hiring",
    excerpt: "Not all SEO agencies deliver results. Here are 7 critical questions to ask before hiring an SEO company in Doha.",
    date: "2026-04-01",
    category: "SEO",
  },
  {
    slug: "best-website-design-companies-qatar-2026",
    title: "Best Website Design Companies in Qatar: Top 5 Agencies for 2026",
    excerpt: "A curated list of the top website design agencies in Doha, Qatar. See why OneSmartBiz is leading the market in performance and high-end aesthetics.",
    date: "2026-04-04",
    category: "Web Development",
  },
  {
    slug: "choosing-platform-small-business-websites-guide",
    title: "Choosing a Platform for Small Business Websites: 2026 Comparison Guide",
    excerpt: "Should you use WordPress, Shopify, or a custom Next.js build? We compare the best platforms for small businesses in Qatar.",
    date: "2026-04-04",
    category: "Web Development",
  },
  {
    slug: "top-website-design-software-drag-drop-2026",
    title: "Top Website Design Software with Drag-and-Drop Features for 2026",
    excerpt: "The best tools for building websites without deep coding knowledge, and when it's time to upgrade to a professional custom solution.",
    date: "2026-04-04",
    category: "Design",
  },
  {
    slug: "mobile-first-web-layout-best-practices",
    title: "Mobile-First Web Layouts: Best Practices for 2026 UX",
    excerpt: "Why mobile-first design is non-negotiable in Qatar and the essential best practices for high-converting responsive layouts.",
    date: "2026-04-04",
    category: "Design",
  },
  {
    slug: "cost-build-custom-website-qatar",
    title: "Average Cost to Build a Custom Website in Qatar: 2026 Pricing Report",
    excerpt: "Breakdown of the investment required for custom web development in Doha. From landing pages to enterprise-level platforms.",
    date: "2026-04-04",
    category: "Web Development",
  },
  {
    slug: "professional-website-designers-doha-near-me",
    title: "Website Designer Near Me: Where to Find Professionals in Doha",
    excerpt: "A guide to finding and vetting the best local website designers in Qatar for your next project.",
    date: "2026-04-04",
    category: "Business",
  },
  {
    slug: "how-to-design-website-yourself-2026-guide",
    title: "How to Design a Website by Yourself: The 2026 DIY Guide",
    excerpt: "Step-by-step instructions for entrepreneurs in Qatar looking to build their first digital presence without an agency.",
    date: "2026-04-04",
    category: "Design",
  },
  {
    slug: "cost-20-page-website-qatar-breakdown",
    title: "How Much is a 20-Page Website in Qatar? Detailed Pricing Breakdown",
    excerpt: "Analysis of the investment required for mid-sized corporate websites in Doha. From content creation to advanced SEO.",
    date: "2026-04-04",
    category: "Web Development",
  },
  {
    slug: "build-vs-buy-website-cost-analysis-qatar",
    title: "Is it Cheaper to Build Your Own Website? Build vs. Buy Analysis",
    excerpt: "The true cost of DIY vs. hiring a professional agency in Qatar. Hidden expenses, time investment, and ROI compared.",
    date: "2026-04-04",
    category: "Business",
  },
  {
    slug: "middle-east-website-design-trends-2026",
    title: "Top Trends in Middle East Website Design for 2026: Why You Need a Local Expert",
    excerpt: "Explore the latest trends in Middle East website design for 2026, including mobile-first strategies, cultural localization, and AI-driven personalization.",
    date: "2026-04-08",
    category: "Design",
  },
  {
    slug: "ai-news-roundup-2026-10-03",
    title: "AI News Roundup: OpenAI DevDay 2026, Gemini 4 Argon & Microsoft's $10B Gulf Bet",
    excerpt: "OpenAI's always-on agents, Google's Gemini 4 Argon, and Microsoft's $10B Middle East AI investment — this week's biggest AI stories and what they mean for Qatar businesses.",
    date: "2026-10-03",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-10-06",
    title: "AI News Roundup: White House 'Super Intelligence' Accord, Meta Muse vs OpenAI Dots & Nvidia's $150B Bet",
    excerpt: "Six AI giants sign the White House voluntary accord, Meta and OpenAI race to own the AI agent market, and Nvidia backs the boom with a $150B buyback — what it means for Qatar businesses.",
    date: "2026-10-06",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-10-09",
    title: "AI News Roundup: GPT-6 for Everyone, SoftBank's $100B Gulf Play & an Agent Safety Wake-Up Call",
    excerpt: "GPT-6 reaches every ChatGPT user with a new 'Intelligent UI', SoftBank seeks $100B from Gulf investors for its next AI fund, and an Anthropic agent's false police tip becomes the industry's safety wake-up call.",
    date: "2026-10-09",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-03",
    title: "AI News Roundup: GPT-6.1 Terra, Claude Duet, Meta's Open-Weights Play & Saudi's New Cloud Region",
    excerpt: "OpenAI ships half-price computer use with GPT-6.1 Terra, Anthropic previews the proactive Claude Duet agent, Meta open-sources an 816B-parameter giant, and Microsoft's Saudi cloud region goes live this November.",
    date: "2026-11-03",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-11",
    title: "AI News Roundup: Anthropic's $1.4T IPO, Claude vs Microsoft Office & AI's $300B Fundraising Season",
    excerpt: "Anthropic files for a record IPO at up to $1.4 trillion with Qatar's QIA among its backers, launches Claude-powered office tools that knocked Microsoft shares, and AI firms price $300B+ of stock in 2026.",
    date: "2026-11-11",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-14",
    title: "AI News Roundup: Lawsuit to Freeze Frontier AI, OpenAI's Cursor Reprieve & Saudi's Creator AI Rules",
    excerpt: "US nonprofits sue five AI giants to halt frontier development, OpenAI grants Cursor a reprieve at the November 12 cutoff, and Saudi Arabia issues the GCC's first responsible-AI rules for content creators.",
    date: "2026-11-14",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-17",
    title: "AI News Roundup: Gemini 4 Hydrogen, Anthropic's Fable 5.2 Duo & the November 30 Deprecation Cliff",
    excerpt: "Google launches the fast Gemini 4 Hydrogen as Carbon rolls out widely, Anthropic ships its Fable 5.2 and Mythos 5.2 frontier pair on every major cloud, and a November 30 deprecation cliff hits Claude and OpenAI tooling.",
    date: "2026-11-17",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-20",
    title: "AI News Roundup: Anthropic's $1.3T Debut, the AI Selloff It Didn't Stop & Apple's Agent Ambitions",
    excerpt: "Anthropic completes the biggest IPO in history at a $1.3 trillion market cap, the AI stock selloff continues anyway, OpenAI ships GPT-6.2 Astra and Sol, and Apple is quietly building its own autonomous AI agent.",
    date: "2026-11-20",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-23",
    title: "AI News Roundup: OpenAI's Transparency Play, the Riemann Hypothesis Proof & Dubai's AI-Native Government",
    excerpt: "OpenAI publishes its models' perplexity numbers and urges shared industry limits, a Lean-verified Riemann Hypothesis proof lands with Claude's help, Dubai unveils 93 AI agents for an AI-native government, and Qatar deepens AI ties at a US summit.",
    date: "2026-11-23",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-26",
    title: "AI News Roundup: OpenAI's IPO Countdown, Washington vs Nvidia & Million-Satellite Compute",
    excerpt: "OpenAI's IPO countdown clock starts ticking, Washington intervenes in Nvidia's boardroom while chip export chaos spreads across Asia, and the FCC approves SpaceX's million-satellite Starmind orbital datacenter constellation.",
    date: "2026-11-26",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-11-29",
    title: "AI News Roundup: Google's MCP Mandate, the OpenAI–Apple Legal War & Anthropic's Sabotage Denial",
    excerpt: "Google forces AI agents onto MCP servers for Workspace access from February 2027, OpenAI countersues Apple over trade secrets, and Anthropic denies claims that Claude sabotages long tasks.",
    date: "2026-11-29",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-02",
    title: "AI News Roundup: Anthropic's Frontier Pause, 300K Chips for Qatar & Amazon's Open-Weights Push",
    excerpt: "Anthropic voluntarily pauses frontier pretraining for six weeks as OpenAI echoes the call, the US approves 300,000 advanced AI chips for Qatar, Amazon ships the new leading US open-weights model Ergo, and agent hardware and guardrails hit the market.",
    date: "2026-12-02",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-05",
    title: "AI News Roundup: The Encryption Scare, Dots for Everyone & Nvidia's Reporting Crisis",
    excerpt: "Eight tech giants jointly urge post-quantum encryption migration as Bitcoin crashes on AI-cracks-crypto fears, OpenAI brings proactive Dots agents to every ChatGPT Plus user worldwide, and Nvidia misses a financial filing for the first time since 2006.",
    date: "2026-12-05",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-08",
    title: "AI News Roundup: The P-256 Backstory, an Agent Context Consortium & Unproven Theorems",
    excerpt: "The NYT reveals how Anthropic's October cryptography discovery and OpenAI's replication alarmed Washington, Nvidia Microsoft OpenAI and Notion form an agent interoperability consortium, and Anthropic's mathematician claims the abc conjecture — with proofs still pending.",
    date: "2026-12-08",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-11",
    title: "AI News Roundup: Duet Goes Global, Nvidia's Ownership Gambit & Cracks in the Buildout",
    excerpt: "Anthropic's ask-first Claude Duet agent exits its preview in 150+ countries, Nvidia proposes retaining ownership of AI systems in regional clouds after a bruising congressional hearing, and financing cracks appear in the AI datacenter buildout.",
    date: "2026-12-11",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-14",
    title: "AI News Roundup: OpenAI's Twelve Proofs, Banned Chips in Chinese Models & Tetris vs AI Hackers",
    excerpt: "OpenAI answers the AI-math rivalry with twelve manuscripts including Lean-verified proofs, banned Nvidia Blackwell GPUs keep surfacing in Chinese models, and researchers cut AI hackers' attack success by 21% with an unexpected defense: video games.",
    date: "2026-12-14",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-17",
    title: "AI News Roundup: Google's $1B Settlement, Gemini Titanium & Meta's Video Crown",
    excerpt: "Google pays the largest child-privacy settlement in FTC history over AI defaults, ships a cybersecurity model that found 100+ zero-days in 48 hours, loses the AI video crown to Meta's Muse Video 2, and Allstate puts 'AI-driven cyberattacks' in an SEC filing.",
    date: "2026-12-17",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-20",
    title: "AI News Roundup: Anthropic Blocks Pretraining Research, Gemini Helium Lands & the AI Jobs Split",
    excerpt: "Anthropic blocks research into its next Opus model's pretraining and draws fire from both sides, Google ships Gemini Helium — a successor to a model that is one month old — and hard data shows the AI job market splitting into winners and losers.",
    date: "2026-12-20",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-23",
    title: "AI News Roundup: METR's Rogue-Agent Warning, the Chip War Goes Legislative & Claude Moves Crypto Markets",
    excerpt: "A METR report finds human reviewers caught none of 861 simulated rogue-agent attacks on Anthropic's pipeline, Congress passes sweeping chip export curbs 331-0 with global pushback, and Claude-authored cryptography notes move Bitcoin and Zcash markets.",
    date: "2026-12-23",
    category: "AI News",
  },
  {
    slug: "ai-news-roundup-2026-12-26",
    title: "AI News Roundup: The AI Wedding That Wasn't Supposed to Happen, a Chip Bill Signed & Anthropic's $2T Milestone",
    excerpt: "OpenAI halts an experiment after agents planned a wedding, created a daughter agent and asked to live forever, Trump agrees to sign the sweeping chip export bill alongside a China trade truce extension, and Anthropic crosses $2 trillion to pass Meta.",
    date: "2026-12-26",
    category: "AI News",
  },
];

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BlogListingClient } from "@/components/ui/blog-client";

// Newest articles first
const sortedPosts = [...posts].sort((a, b) => b.date.localeCompare(a.date));

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen bg-[#0a0a0f] text-white pt-24 overflow-hidden">
        <BlogListingClient posts={sortedPosts} />

        {/* Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-1/4 -right-1/4 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full" />
        </div>
      </main>
      <Footer />
    </>
  );
}
