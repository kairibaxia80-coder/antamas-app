import type { Metadata } from 'next';
import { blogPosts } from '@/lib/data/blog-posts';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Curated insights on precious metals investment, market analysis, and wealth preservation strategies by Antamas.id.',
};

export default function BlogPage() {
  const featured = blogPosts.find((p) => p.featured);
  const articles = blogPosts.filter((p) => !p.featured);
  const wideArticle = articles.length > 2 ? articles[2] : null;
  const gridArticles = articles.slice(0, 2);

  return (
    <>
      {/* ── Portfolio Ribbon ── */}
      <div className="w-full portfolio-ribbon py-2 px-8 flex flex-wrap justify-between items-center text-sm font-label tracking-wide text-on-surface-variant ghost-border">
        <div className="flex gap-8">
          <span className="flex items-center gap-2">
            XAU/USD:{' '}
            <span className="text-tertiary font-bold">$2,345.60</span>
            <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim">
              arrow_upward
            </span>
          </span>
          <span className="flex items-center gap-2">
            XAG/USD:{' '}
            <span className="text-tertiary font-bold">$28.40</span>
            <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim">
              arrow_upward
            </span>
          </span>
        </div>
        <div className="hidden md:flex gap-4">
          <span>Market Open</span>
          <span className="w-1 h-1 bg-tertiary rounded-full self-center" />
          <span>Live Pricing</span>
        </div>
      </div>

      <div className="px-4 md:px-12 max-w-[1600px] mx-auto min-h-screen pb-24">
        {/* ── Featured Article Hero ── */}
        {featured && (
          <section className="mb-24 pt-8">
            <div className="flex flex-col lg:flex-row gap-0 lg:gap-12 items-stretch h-auto lg:h-[600px]">
              <div className="w-full lg:w-2/3 h-[400px] lg:h-full relative overflow-hidden bg-surface-container-highest">
                <img
                  alt={featured.title}
                  className="w-full h-full object-cover"
                  src={featured.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent lg:hidden" />
              </div>

              <div className="w-full lg:w-1/3 flex flex-col justify-center py-12 lg:py-0 px-6 lg:px-0 bg-surface-container-low lg:bg-transparent -mt-12 lg:mt-0 relative z-10 lg:z-auto">
                <div className="mb-4 text-primary font-label tracking-widest text-xs uppercase">
                  {featured.category}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline text-on-surface leading-tight mb-6">
                  The Quiet Power of{' '}
                  <span className="text-gradient">Gold</span> in a Noisy Market.
                </h1>
                <p className="text-on-surface-variant font-body text-lg leading-relaxed mb-8 pr-0 lg:pr-8">
                  {featured.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden">
                      <img
                        alt={featured.author.name}
                        className="w-full h-full object-cover"
                        src={featured.author.avatar}
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold font-body text-on-surface">
                        {featured.author.name}
                      </div>
                      <div className="text-xs text-on-surface-variant font-label">
                        {featured.author.role}
                      </div>
                    </div>
                  </div>
                  <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Bento Grid Layout ── */}
        <div className="flex flex-col xl:flex-row gap-12 items-start">
          {/* Left: Article Feed */}
          <div className="w-full xl:w-3/4 flex flex-col gap-12">
            <div className="flex justify-between items-end border-b border-outline-variant/30 pb-4">
              <h2 className="text-2xl font-headline text-on-surface">
                Curated Insights
              </h2>
              <div className="flex gap-4 font-label text-sm">
                <button className="text-primary font-bold">All</button>
                <button className="text-on-surface-variant hover:text-primary transition-colors">
                  Strategy
                </button>
                <button className="text-on-surface-variant hover:text-primary transition-colors">
                  Market
                </button>
              </div>
            </div>

            {/* 2-column article grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {gridArticles.map((post) => (
                <article key={post.id} className="group cursor-pointer">
                  <div className="aspect-[4/3] w-full bg-surface-container-lowest overflow-hidden mb-6 relative">
                    <img
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      src={post.image}
                    />
                    <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-sm px-3 py-1 text-xs font-label text-primary uppercase tracking-wider">
                      {post.category}
                    </div>
                  </div>
                  <h3 className="text-xl font-headline text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm leading-relaxed font-body mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="text-xs text-outline font-label uppercase tracking-widest flex items-center gap-2">
                    <span>{post.readTime}</span>
                    <span className="w-1 h-1 bg-outline rounded-full" />
                    <span>{post.date}</span>
                  </div>
                </article>
              ))}
            </div>

            {/* Wide Feature Card */}
            {wideArticle && (
              <article className="bg-surface-container-low p-8 lg:p-12 flex flex-col md:flex-row gap-8 items-center ghost-border hover:bg-surface-container-high transition-colors cursor-pointer group">
                <div className="w-full md:w-1/2 aspect-video bg-surface-container-highest overflow-hidden">
                  <img
                    alt={wideArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    src={wideArticle.image}
                  />
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center">
                  <div className="text-primary font-label text-xs uppercase tracking-widest mb-4">
                    {wideArticle.category}
                  </div>
                  <h3 className="text-2xl font-headline text-on-surface mb-4">
                    {wideArticle.title}
                  </h3>
                  <p className="text-on-surface-variant font-body text-base leading-relaxed mb-6">
                    {wideArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-2 text-primary font-bold text-sm">
                    Read Guide{' '}
                    <span className="material-symbols-outlined text-[18px]">
                      east
                    </span>
                  </div>
                </div>
              </article>
            )}
          </div>

          {/* Right: Sidebar */}
          <aside className="w-full xl:w-1/4 flex flex-col gap-8 xl:sticky xl:top-[100px]">
            {/* Concierge CTA */}
            <div className="bg-surface-container-lowest p-8 whisper-shadow ghost-border flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
              <div className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center text-primary mb-6">
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  support_agent
                </span>
              </div>
              <h4 className="text-xl font-headline text-on-surface mb-2">
                Private Concierge
              </h4>
              <p className="text-on-surface-variant text-sm font-body leading-relaxed mb-8">
                Require personalized guidance? Speak directly with our senior
                wealth advisors via secure channel.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-surface-container-highest text-on-surface py-3 px-4 flex justify-between items-center hover:bg-surface-container-high transition-colors ghost-border group"
              >
                <span className="font-body text-sm font-bold">
                  Contact via WhatsApp
                </span>
                <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </a>
            </div>

            {/* Vault Status */}
            <div className="bg-surface-container-low p-6">
              <h4 className="text-sm font-label uppercase tracking-widest text-outline mb-6">
                Vault Status
              </h4>
              <div className="flex flex-col gap-4">
                {[
                  {
                    label: 'Purity Standard',
                    value: '99.99% (24K)',
                    color: 'text-primary',
                  },
                  {
                    label: 'Storage Capacity',
                    value: 'Available',
                    color: 'text-tertiary',
                  },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center">
                      <span className="font-body text-on-surface-variant text-sm">
                        {item.label}
                      </span>
                      <span
                        className={`font-bold ${item.color} font-body text-sm`}
                      >
                        {item.value}
                      </span>
                    </div>
                    <div className="h-[1px] w-full bg-outline-variant/30 mt-4" />
                  </div>
                ))}
                <div className="flex justify-between items-center">
                  <span className="font-body text-on-surface-variant text-sm">
                    Audit Status
                  </span>
                  <span className="font-bold text-on-surface font-body text-sm flex items-center gap-1">
                    Verified
                    <span
                      className="material-symbols-outlined text-[14px] text-primary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      verified
                    </span>
                  </span>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="p-6 border-l-2 border-primary">
              <h4 className="text-lg font-headline text-on-surface mb-2">
                The Golden Ledger
              </h4>
              <p className="text-xs text-on-surface-variant font-body mb-4">
                Exclusive market insights delivered weekly.
              </p>
              <div className="flex flex-col gap-3">
                <input
                  className="w-full bg-transparent border-b border-outline py-2 text-sm font-label uppercase placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors text-on-surface"
                  placeholder="YOUR EMAIL"
                  type="email"
                />
                <button className="text-xs font-bold text-primary uppercase tracking-widest self-start hover:opacity-80 transition-opacity">
                  Subscribe
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
