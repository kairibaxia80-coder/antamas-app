import type { Metadata } from 'next';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Emas Antam - Gold Investment',
  description:
    'Secure your wealth with certified Emas Antam. 24K pure gold with LBMA accreditation, concierge delivery, and private vaulting by Antamas.id.',
};

export default function EmasAntamPage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="min-h-[calc(100vh-72px)] relative flex items-center px-6 md:px-16 overflow-hidden bg-surface">
        <div className="absolute right-0 top-0 w-1/2 h-full bg-surface-container-low rounded-l-[120px] opacity-50 z-0" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          {/* Text */}
          <div className="flex flex-col justify-center items-start z-10 max-w-2xl pt-12 lg:pt-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface-container-highest rounded-full mb-8">
              <span
                className="material-symbols-outlined text-primary text-sm"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                verified
              </span>
              <span className="font-label text-xs tracking-widest text-primary uppercase">
                Certified Antam Gold
              </span>
            </div>

            <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl text-on-surface leading-[1.1] mb-6">
              Secure Your Wealth With{' '}
              <span className="text-primary">Emas Antam</span>
            </h1>

            <p className="font-body text-lg text-on-surface-variant mb-12 tracking-[0.02em] leading-relaxed max-w-lg">
              Experience the prestige of certified physical gold. Antamas.id
              provides VVIP access to pure 24K Antam gold, delivered with
              uncompromising security and concierge-level service.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-sm signature-gradient text-on-primary font-body font-semibold hover:opacity-90 transition-all"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chat
                </span>
                Inquire via WhatsApp
              </a>
              <button className="inline-flex items-center justify-center px-8 py-4 rounded-sm border border-outline-variant/15 text-on-surface font-body font-medium hover:bg-surface-container-low transition-colors">
                View Portfolio
              </button>
            </div>
          </div>

          {/* Price Card */}
          <div className="relative flex items-center justify-center mt-12 lg:mt-0 z-10">
            <div className="relative w-full max-w-md aspect-[4/5] bg-surface-container-lowest rounded-sm p-8 whisper-shadow ghost-border">
              {/* Price Header */}
              <div className="flex justify-between items-start mb-8 pb-6 border-b border-surface-container-highest">
                <div>
                  <p className="font-label text-xs tracking-widest text-on-surface-variant uppercase mb-2">
                    Current Spot Price
                  </p>
                  <h3 className="font-headline text-3xl text-primary">
                    Rp 1.150.000{' '}
                    <span className="text-sm font-body text-on-surface-variant">
                      /gr
                    </span>
                  </h3>
                </div>
                <div className="flex items-center gap-1 text-tertiary bg-tertiary-fixed-dim/20 px-3 py-1 rounded-full">
                  <span className="material-symbols-outlined text-[16px]">
                    trending_up
                  </span>
                  <span className="font-label text-xs font-bold">+1.2%</span>
                </div>
              </div>

              {/* Gold Image */}
              <div className="w-full h-48 bg-surface-container-high rounded-sm mb-8 relative overflow-hidden group">
                <img
                  alt="Gold bullion bars"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJa9xdopIXDIUoardsm-dPLBYRvHCWjUlmp6sCDTSY_GMX21pvZAw0QynSPtP5CLQdKO2bKQx-sZnH2KhXvMwUjGDpHKZWtwSJkyhGWAyL_ggtJ6Q7omQXTMp8CHD-6BqRsSv8yANUtcuVolyBLX3xcuz_G6FAEPB6UtdJ9l4BES-QwtpILfjaIY1M1b9Ftbw1yBHFvzEzcZ1iVoFq-5-U7XyhkRw_0R29Yys93-Ut_40K49I0LinlbTeQMypBCtT64JidDLRMl7a1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-primary-container"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    workspace_premium
                  </span>
                  <span className="font-label text-xs text-surface uppercase tracking-wider">
                    LM Antam 100g
                  </span>
                </div>
              </div>

              {/* Specs */}
              <div className="space-y-4">
                {[
                  { label: 'Purity', value: '99.99% (24K)' },
                  { label: 'Certification', value: 'LBMA Accredited' },
                  {
                    label: 'Availability',
                    value: 'In Vault',
                    highlight: true,
                  },
                ].map((spec, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-body text-sm text-on-surface-variant">
                      {spec.label}
                    </span>
                    <span
                      className={`font-body font-bold ${
                        spec.highlight ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-4 top-12 bg-surface-container-lowest p-4 rounded-sm whisper-shadow ghost-border flex items-center gap-3 hidden lg:flex">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">
                  shield_locked
                </span>
              </div>
              <div>
                <p className="font-label text-xs text-on-surface-variant uppercase tracking-wider">
                  Fully Insured
                </p>
                <p className="font-body text-sm font-bold text-on-surface">
                  Vault Storage
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Benefits Bento Grid ── */}
      <section className="py-24 px-6 md:px-16 bg-surface-container-low">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 max-w-2xl">
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-4">
              The Antamas Advantage
            </h2>
            <p className="font-body text-lg text-on-surface-variant tracking-[0.02em]">
              Elevating the standard of precious metal investments through
              transparency, security, and concierge service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: 'verified_user',
                iconColor: 'text-primary',
                title: 'Guaranteed Authenticity',
                desc: 'Every gram of Emas Antam purchased through Antamas.id comes with a verifiable CertiCard, ensuring LBMA-accredited purity and weight.',
                span: 'md:col-span-2',
              },
              {
                icon: 'real_estate_agent',
                iconColor: 'text-tertiary',
                title: 'Concierge Delivery',
                desc: 'Fully insured, discreet, and secure delivery directly to your designated address via our private logistics network.',
                span: '',
              },
              {
                icon: 'account_balance',
                iconColor: 'text-primary',
                title: 'Private Vaulting',
                desc: 'Opt for complimentary allocated storage in our highly secure, independent vaulting facilities.',
                span: '',
              },
              {
                icon: 'monitoring',
                iconColor: 'text-tertiary',
                title: 'Real-Time Liquidity',
                desc: 'Seamlessly liquidate your holdings with our competitive buyback guarantee, executing at transparent spot market rates.',
                span: 'md:col-span-2',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className={`bg-surface-container-lowest p-10 rounded-sm whisper-shadow ghost-border group hover:bg-surface-container-highest transition-colors duration-500 ${feature.span}`}
              >
                <div className="w-14 h-14 rounded-full bg-surface-container-high flex items-center justify-center mb-8">
                  <span
                    className={`material-symbols-outlined ${feature.iconColor} text-[28px]`}
                  >
                    {feature.icon}
                  </span>
                </div>
                <h3 className="font-headline text-xl text-on-surface mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-on-surface-variant leading-relaxed max-w-md">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 md:px-16 bg-surface">
        <div className="max-w-5xl mx-auto bg-surface-container-highest rounded-sm p-12 md:p-20 relative overflow-hidden text-center whisper-shadow">
          <div className="relative z-10 flex flex-col items-center">
            <span
              className="material-symbols-outlined text-[48px] text-primary mb-6"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              diamond
            </span>
            <h2 className="font-headline text-4xl md:text-5xl text-on-surface mb-6 max-w-2xl">
              Ready to solidify your portfolio with physical gold?
            </h2>
            <p className="font-body text-lg text-on-surface-variant mb-12 max-w-xl">
              Our private wealth advisors are available to discuss your
              investment strategy and facilitate your acquisition securely.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 rounded-sm signature-gradient text-on-primary font-body font-semibold text-lg hover:shadow-[inset_0_0_0_1px_rgba(118,90,0,1)] transition-all transform hover:-translate-y-1"
            >
              <span className="material-symbols-outlined text-[24px]">
                chat
              </span>
              Contact Private Advisor
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
