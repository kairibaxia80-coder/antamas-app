import type { Metadata } from 'next';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Perak - Silver Investment',
  description:
    'Enduring value, industrial strength. Invest in silver with Antamas.id — the trusted platform for precious metals trading.',
};

export default function PerakPage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative px-8 md:px-16 lg:px-24 min-h-[calc(100vh-72px)] flex flex-col justify-center py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 z-10 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/15">
              <div className="w-2 h-2 rounded-full bg-accent-silver" />
              <span className="font-label text-xs tracking-widest text-on-surface-variant uppercase">
                The Industrial Precious Metal
              </span>
            </div>

            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl leading-tight text-on-surface">
              Enduring Value, <br />
              <span className="text-gradient-silver italic">
                Industrial Strength.
              </span>
            </h1>

            <p className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl tracking-wide leading-relaxed">
              Silver (Perak) offers a unique duality: a historical store of
              wealth and an indispensable industrial component. Secure your
              portfolio with the metal driving tomorrow&apos;s technology.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="signature-gradient text-on-primary px-8 py-4 rounded-sm font-label font-bold tracking-widest uppercase text-sm inline-flex items-center justify-center hover:shadow-[inset_0_0_0_1px_#765a00] transition-all group"
              >
                Start Silver Portfolio
                <span className="material-symbols-outlined ml-3 group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </a>
              <button className="px-8 py-4 rounded-sm font-label font-bold tracking-widest uppercase text-sm inline-flex items-center justify-center text-on-surface border border-outline-variant/30 hover:bg-surface-container-low transition-colors">
                View Market Data
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-accent-silver/5 rounded-full blur-3xl -z-10 transform translate-x-10 translate-y-10" />
            <div className="relative rounded-sm overflow-hidden whisper-shadow bg-surface-container-highest p-4">
              <img
                alt="Silver bars"
                className="w-full h-[600px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0W8UbaGwe-mHquBb7c12PJ9Fgs0btYuLzSC0Nj38N_L0w-rsfXTowQZnQcFxLiNaRruj7AwhQ1nriwZeSPS_exAFNQPf8iy7z-CAzHA7VO3njSVClCD6Q523w_rF3Ss4SNGI2tdiSFQKQFzgWlIx-FrIAXx_0C-u-89LRFN5IpBOnLrqZQoCiuyeVOW1Hz5ZzMldmHtYH5CJcyEzXLZkRZha8PIRpmyTtvpnuCGg2BQ8nK0rc1r8CdGhpVwMOuKggkps2DGrvQxuV"
              />
              {/* Floating Price */}
              <div className="absolute bottom-10 left-10 glass-panel p-6 rounded-sm border border-outline-variant/20 shadow-lg">
                <p className="font-label text-xs tracking-widest uppercase text-on-surface-variant mb-1">
                  Current Spot (IDR)
                </p>
                <p className="font-headline text-3xl font-bold text-on-surface">
                  Rp 14.500{' '}
                  <span className="text-sm font-body font-normal text-on-surface-variant">
                    /g
                  </span>
                </p>
                <div className="flex items-center mt-2 text-tertiary">
                  <span className="material-symbols-outlined text-sm">
                    trending_up
                  </span>
                  <span className="font-body text-sm ml-1 font-semibold">
                    +1.2% (24h)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Silver Section ── */}
      <section className="py-24 px-6 md:px-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-2xl">
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4">
              Why Silver?
            </h2>
            <p className="font-body text-lg text-on-surface-variant">
              A unique investment opportunity combining historical wealth
              preservation with industrial demand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: 'attach_money',
                title: 'Accessible Entry',
                desc: 'Lower entry point than gold, making it ideal for diversifying your precious metals portfolio with significant upside potential.',
              },
              {
                icon: 'factory',
                title: 'Industrial Demand',
                desc: 'Silver is indispensable in electronics, solar energy, and medical devices — providing fundamental demand support for prices.',
              },
              {
                icon: 'trending_up',
                title: 'Growth Potential',
                desc: 'Historically undervalued relative to gold, silver offers asymmetric upside potential during precious metals bull markets.',
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-surface-container-lowest p-10 rounded-sm whisper-shadow ghost-border hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-tertiary-container flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-tertiary text-[28px]">
                    {card.icon}
                  </span>
                </div>
                <h3 className="font-headline text-xl text-on-surface mb-3">
                  {card.title}
                </h3>
                <p className="font-body text-on-surface-variant leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
