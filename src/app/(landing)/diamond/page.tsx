import type { Metadata } from 'next';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Diamond - Luxury Investment',
  description:
    'Flawless Brilliance. Curated investment-grade diamonds certified by GIA, secured in state-of-the-art private vaults by Antamas.id.',
};

export default function DiamondPage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center bg-surface-container-low px-8 md:px-16 lg:px-24 mb-24 md:mb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-primary-container/10 to-transparent blur-3xl z-0 pointer-events-none" />

        <div className="grid md:grid-cols-2 gap-16 items-center w-full max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col gap-8">
            <span className="font-label text-sm tracking-[0.2em] uppercase text-primary">
              The Ultimate Asset
            </span>
            <h1 className="font-headline text-5xl md:text-7xl text-on-surface leading-tight">
              Flawless <br /> Brilliance.
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-md tracking-wide">
              Curated investment-grade diamonds, certified for exceptional
              purity and enduring value. A legacy secured in stone.
            </p>
            <div className="flex items-center gap-6 mt-4">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="signature-gradient text-on-primary px-8 py-4 rounded-sm font-label text-sm tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center gap-3"
              >
                <span className="material-symbols-outlined">chat_bubble</span>
                Bespoke Consultation
              </a>
            </div>
          </div>

          <div className="relative h-[500px] md:h-[700px] rounded-sm overflow-hidden bg-surface-container-lowest flex items-center justify-center p-8">
            <img
              alt="Brilliant cut diamond"
              className="w-full h-full object-cover rounded-sm mix-blend-multiply opacity-90 grayscale transition-all duration-700 hover:grayscale-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD25DVRA7YZmhT5S1tZ9jDHsDxCO5WMlCmfwTPuYvTInpoXAgM6wnQ9D-7IQzCWiFpSu635pf-h-qEJQw1CqbOoOa0fs4sp4tllpeZRl8h3I-uuyh7oA6tjiw3mPDPiBHcfXMJiE950ssS354sb9gMutI8l_R8rXqV2Lqw-_AUPBHYZmHsDG4sDG1jlvxVHWPtQNXKQZVKF_fFIx5QYpBY0Ko8bImyxhoyPdwVBRLm31liQkIp9r9ZQe5ML04KBxFQRBJyHlpgk9gvp"
            />
            <div className="absolute inset-0 border border-outline-variant/20 rounded-sm m-4 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ── Exclusivity Bento Grid ── */}
      <section className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 mb-24 md:mb-32">
        <div className="mb-16">
          <h2 className="font-headline text-3xl md:text-4xl text-on-surface mb-4">
            Uncompromising Standards
          </h2>
          <p className="font-body text-on-surface-variant max-w-2xl tracking-wide">
            Every stone in our vault meets rigorous international grading
            criteria, ensuring absolute authenticity and investment security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* GIA Certified */}
          <div className="bg-surface-container-high p-10 rounded-sm flex flex-col justify-between min-h-[300px]">
            <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-tertiary">
                verified
              </span>
            </div>
            <div>
              <h3 className="font-headline text-xl text-on-surface mb-3">
                GIA Certified
              </h3>
              <p className="font-body text-on-surface-variant text-sm tracking-wide">
                Each diamond is accompanied by a grading report from the
                Gemological Institute of America.
              </p>
            </div>
          </div>

          {/* Flawless Provenance (2-col) */}
          <div className="bg-surface-container-lowest p-10 rounded-sm flex flex-col justify-between min-h-[300px] md:col-span-2 relative overflow-hidden group">
            <div className="absolute inset-0 z-0">
              <img
                alt="Diamond refraction"
                className="w-full h-full object-cover opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwRokCqpdTiVvhC_6RZV2aBBBEn7UBpJAXR6DhEe2LilmG4XO8ctvjU9X-9J4XwrU9peA2qvytgvHj5ETsSOztH9vkcGQysLCrksYD-y7WCg5L6XroKegzSW-HGOcaW-jVBErSm2cnC-Dk1JYII2CVEJQsnIv6Ra73WExelXJidaEWzP1MRLVwa4hYh8dylsr-0XFb-5PBrVWZrfrFp2qo6VFXwy38ZYaR_FS0A52GvFRlvo8kTXNPaB5q90DPjZKeErnizXtd4VNO"
              />
            </div>
            <div className="relative z-10 w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center mb-8 border border-outline-variant/30">
              <span className="material-symbols-outlined text-primary">
                diamond
              </span>
            </div>
            <div className="relative z-10 max-w-md">
              <h3 className="font-headline text-xl text-on-surface mb-3">
                Flawless Provenance
              </h3>
              <p className="font-body text-on-surface-variant text-sm tracking-wide leading-relaxed">
                We source directly from ethical mines, guaranteeing conflict-free
                origins and maintaining a transparent chain of custody from earth
                to vault.
              </p>
            </div>
          </div>

          {/* Vault Security (2-col, tertiary bg) */}
          <div className="bg-tertiary p-10 rounded-sm flex flex-col justify-between min-h-[300px] md:col-span-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
            <div className="relative z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-8 backdrop-blur-sm">
              <span className="material-symbols-outlined text-on-tertiary">
                security
              </span>
            </div>
            <div className="relative z-10">
              <h3 className="font-headline text-xl text-on-tertiary mb-3">
                Vault Security
              </h3>
              <p className="font-body text-tertiary-fixed-dim text-sm tracking-wide">
                Stored in our fully insured, climate-controlled, state-of-the-art
                private digital vaults in Singapore.
              </p>
            </div>
          </div>

          {/* Liquid Asset */}
          <div className="bg-surface-container-high p-10 rounded-sm flex flex-col justify-between min-h-[300px]">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center mb-8 border border-outline-variant/30">
              <span className="material-symbols-outlined text-on-surface">
                handshake
              </span>
            </div>
            <div>
              <h3 className="font-headline text-xl text-on-surface mb-3">
                Liquid Asset
              </h3>
              <p className="font-body text-on-surface-variant text-sm tracking-wide">
                Seamless buy-back guarantee at competitive global market rates.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
