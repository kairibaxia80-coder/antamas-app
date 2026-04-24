import type { Metadata } from 'next';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Emas Karat - Gold Jewelry Collection',
  description:
    'Where Craftsmanship Meets Investment. Discover the enduring beauty of karat gold jewelry — curated by Antamas.id.',
};

export default function EmasKaratPage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center bg-surface-container-lowest overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero background"
            className="w-full h-full object-cover opacity-20"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrTxkeea6TANtq7PhJsU8DCL5gQCZPvySIuctFF99B92nHUw_EJkOFd3msa5e6Gjpj0wPAiDS8HxkxTjBuERpKRQRhKI-DZ-IXfWVyUHfwFTYpahI77UKqd_o21j4EYfT_jT8or0U87o35j39yJgnhPDaR1ptUeqVJB0bYqFKjqNCd81T6odCSeNQc9Qx6yOD70niWUtFJvWlvzt_sUOhc50z1Q2iALIwujJ_fxxWjnUJfoDTeOjga-AJ3eK15j5pTzQWkdiL4gTBA"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent" />
        </div>

        <div className="container mx-auto px-8 md:px-12 relative z-10 grid md:grid-cols-2 gap-12 items-center py-24">
          <div className="max-w-2xl">
            <p className="font-label text-xs tracking-widest text-outline mb-4 uppercase">
              Emas Karat Collection
            </p>
            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl text-on-surface leading-tight mb-6">
              Where Craftsmanship <br />
              <span className="text-primary">Meets Investment.</span>
            </h1>
            <p className="font-body text-lg text-on-surface-variant mb-10 tracking-wide max-w-xl">
              Discover the enduring beauty of karat gold. Curated for the
              discerning investor who values both exquisite design and intrinsic
              wealth.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="signature-gradient text-on-primary font-body font-medium py-4 px-8 rounded-sm hover:opacity-90 transition-all flex items-center gap-2 relative overflow-hidden group"
              >
                <span className="relative z-10">Order Custom Gold</span>
                <span className="material-symbols-outlined relative z-10 text-xl">
                  arrow_forward
                </span>
              </a>
              <button className="border border-outline-variant/15 text-on-surface font-body font-medium py-4 px-8 rounded-sm hover:bg-surface-container-high transition-colors">
                View Collection
              </button>
            </div>
          </div>

          <div className="hidden md:block relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary-container/20 to-transparent rounded-full blur-2xl" />
            <img
              alt="Elegant gold necklace"
              className="relative z-10 w-full max-w-md ml-auto rounded-sm shadow-[0_40px_60px_-15px_rgba(28,29,11,0.1)]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbexVniktIbbGTSbHhr_Z2RFPoNJnKYjkkP7wc26lJeB5CplRFzlRNyUMfS0qdhTsG7IqkEiB0Vyjyo8Mmoe6MwmVm8vtIaMShyhkgQT2_ydVpp5PXQu8rJ_upR5z7P0cTAowSL86g-KEiJOZqrQ5m6UxPynLPTZIQ7Q-lAUaj8-sZ11EJgtU_kU3gDn-ys66kxhEOOuh4dPkhQNQ8JBWBDy4zXsDFnnEjfS3SmHljWu5wd4Jm0v880IUq8FRQBlQPHWPiCGcd0zyM"
            />
          </div>
        </div>
      </section>

      {/* ── Purity / Karat Info Section ── */}
      <section className="py-24 bg-surface-container-low">
        <div className="container mx-auto px-8 md:px-12">
          <div className="mb-16 md:w-2/3">
            <h2 className="font-headline text-4xl text-on-surface mb-4">
              The Standard of Purity
            </h2>
            <p className="font-body text-lg text-on-surface-variant">
              Uncompromising quality in every piece. We offer a transparent,
              certified approach to gold jewelry investment.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Certified Karatage */}
            <div className="bg-surface-container-highest p-10 rounded-sm hover:shadow-[0_20px_40px_-10px_rgba(28,29,11,0.05)] transition-shadow">
              <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-tertiary">
                  verified
                </span>
              </div>
              <h3 className="font-headline text-xl text-on-surface mb-3">
                Certified Karatage
              </h3>
              <p className="font-body text-on-surface-variant">
                Every piece is accompanied by a certificate of authenticity
                guaranteeing the exact karat weight and purity.
              </p>
            </div>

            {/* Master Craftsmanship (2-col with bg image) */}
            <div className="bg-surface-container-highest p-10 rounded-sm md:col-span-2 relative overflow-hidden group">
              <div className="absolute inset-0 z-0">
                <img
                  alt="Craftsmanship"
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-500"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkgwpKke_-mpDrYVwhS2qnOdVvzev2OvrNBO7BMPgk9YAgdpPN90QODTbbAWEjiAGHOMIingRWqHjp0U_DnyZd7ziD-YWLc_Z8PhT7UCSRTsC7p2zubakJwQHAWH-b62tqv6EgtwDImsyO-TlhGuqrTV7EcYyrFSVRBxMRV42blj03rbTzcSnIqDd1Qz5q9F5iBz_yiYTWYBZSEqGUS_hFSr869zbDO2t9gmQ-McY-KF7UvrCr_FkZVdGN61VIsRLWOI33zyuYKThe"
                />
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="w-12 h-12 rounded-full bg-primary-container/20 backdrop-blur-sm flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-primary">
                    handyman
                  </span>
                </div>
                <div>
                  <h3 className="font-headline text-xl text-on-surface mb-3">
                    Master Craftsmanship
                  </h3>
                  <p className="font-body text-on-surface max-w-md">
                    Our artisans blend heritage techniques with modern precision
                    to create timeless investments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Karat Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {[
              {
                karat: '24K',
                purity: '99.9%',
                desc: 'The purest form of gold. Ideal for investment. Softer metal with the deepest yellow color.',
              },
              {
                karat: '22K',
                purity: '91.6%',
                desc: 'Strong and durable with a rich gold hue. Perfect for traditional jewelry and daily wear.',
              },
              {
                karat: '18K',
                purity: '75%',
                desc: 'Versatile and sturdy. Ideal for gemstone settings and modern jewelry designs.',
              },
            ].map((k, i) => (
              <div
                key={i}
                className="bg-surface-container-lowest p-8 rounded-sm ghost-border text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="text-4xl font-headline text-primary font-bold mb-2">
                  {k.karat}
                </div>
                <div className="font-label text-sm tracking-widest text-on-surface-variant uppercase mb-4">
                  {k.purity} Pure
                </div>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {k.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
