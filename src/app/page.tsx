import Link from 'next/link';
import Image from 'next/image';
import { WHATSAPP_LINK } from '@/lib/constants';
import { testimonials } from '@/lib/data/testimonials';

export default function HomePage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center bg-surface-container-lowest overflow-hidden px-6 md:px-16 py-24">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero Background"
            className="w-full h-full object-cover opacity-20 mix-blend-multiply"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKEajOeeqcp68QzJf9gMJO1vu1i5JCmCS5Em4NzGphA3XW_TRn9GwCQ6d-qgFbkUnnv30jm106Fom69CL5pS6EXjTCl0z_DK52PAzISiZ0wLtf4-Xh3MuOXmLj04yro4RRjvNlE7IpyD9Am9VpVCe8O_UtkkkQ-EhZHq7WHyMHcxxHJJs7GUF6t_1HHZ18NG0s3m5KprH6hyX90Tzq3OWawyfLN0oHm_I3NX2oBGkP2LzZZ1pV9zQFtuzr8iGAH00SR2aMgFZyXftz"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8">
            <span className="inline-block font-label text-sm tracking-[0.2em] uppercase text-primary border border-outline-variant/30 px-4 py-1.5 rounded-full bg-surface/50 backdrop-blur-sm">
              The Digital Private Vault
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-bold text-on-surface leading-[1.1] tracking-tight">
              Elevate Your Wealth with{' '}
              <span className="bg-gradient-to-r from-primary to-primary-container text-transparent bg-clip-text">
                Pure Elegance.
              </span>
            </h1>
            <p className="font-body text-xl text-on-surface-variant max-w-2xl leading-relaxed tracking-wide">
              Experience the zenith of precious metals trading. Antamas.id
              offers curated access to investment-grade gold, silver, and
              diamonds through a bespoke digital concierge.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Link
                href="/emas-antam"
                className="signature-gradient text-on-primary-fixed px-8 py-4 rounded-sm font-label font-bold tracking-wider text-sm hover:opacity-90 transition-all shadow-[0_4px_14px_rgba(118,90,0,0.2)] text-center"
              >
                Begin Your Portfolio
              </Link>
              <Link
                href="/services"
                className="group flex items-center justify-center gap-2 px-8 py-4 rounded-sm font-label font-bold tracking-wider text-sm text-on-surface border border-outline-variant/50 hover:bg-surface-container-high transition-colors"
              >
                Explore Assets
                <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:col-span-5 relative h-[500px] w-full rounded-sm overflow-hidden shadow-[0_40px_80px_rgba(28,29,11,0.08)] hidden lg:block">
            <img
              alt="Fine Gold Bar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYU_m9sG8ql1uLxDmuNzfboflpA6ySrI7uz_igVLnubAQsiu2gtFKt-jTSILmhOfAaYFXS5uqnUepwaYqW51n2cEHY-zhMzSOBwzRjcXQxx5sfDgov1KDQ8Z5TYe5X-zoNt6MnyluXiI8kQ7jG1F4nKf9I8siI5pEQ4NYDOeivS6qrvV0VG_0i4aqSUMzzvHs0DsYwMp4sKLss4ViKJHG2MJ6mDYNqVomfeKivggmbfoyjStsk5SjDvvWcpByS9TArkmxB4u1fDSru"
            />
          </div>
        </div>
      </section>

      {/* ── Portfolio Ribbon ── */}
      <div className="w-full bg-surface-container-low backdrop-blur-md border-y border-outline-variant/10 py-4 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm font-label tracking-widest text-on-surface-variant">
          <span className="text-primary font-bold">LIVE SPOT</span>
          <div className="flex gap-8 md:gap-12">
            <div className="flex items-center gap-2">
              <span>XAU/USD</span>
              <span className="text-tertiary font-bold">$2,045.60</span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim text-xs">
                arrow_upward
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <span>XAG/USD</span>
              <span>$22.84</span>
              <span className="material-symbols-outlined text-outline text-xs">
                remove
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span>PT/USD</span>
              <span className="text-error">$890.20</span>
              <span className="material-symbols-outlined text-error text-xs">
                arrow_downward
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── The Antamas Standard ── */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-24 gap-8">
            <div className="max-w-2xl">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-6">
                The Antamas Standard
              </h2>
              <p className="font-body text-lg text-on-surface-variant leading-relaxed">
                We redefine precious metals acquisition. Not merely a
                transaction, but a curated legacy building experience backed by
                uncompromising security and authenticity.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: 'verified',
                title: 'Certified Authenticity',
                desc: 'Every ounce is LBMA-certified, globally recognized, and independently audited for purity and provenance.',
              },
              {
                icon: 'security',
                title: 'Fortified Vaulting',
                desc: 'Your assets are secured in private, non-bank vaulting facilities with military-grade protocols and full insurance coverage.',
              },
              {
                icon: 'diamond',
                title: 'Bespoke Concierge',
                desc: 'Dedicated wealth managers provide tailored acquisition strategies, market insights, and discreet execution.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-surface-container-highest p-12 rounded-sm group hover:bg-surface-container-low transition-colors duration-500"
              >
                <div className="w-16 h-16 rounded-full bg-tertiary-container flex items-center justify-center mb-8">
                  <span className="material-symbols-outlined text-on-tertiary-container text-3xl">
                    {feature.icon}
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">
                  {feature.title}
                </h3>
                <p className="font-body text-on-surface-variant leading-relaxed mb-8">
                  {feature.desc}
                </p>
                <div className="h-[1px] w-full bg-outline-variant/30 group-hover:bg-primary/30 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-surface-container-high relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg
            className="w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 100 100"
          >
            <path
              className="text-primary"
              d="M0,100 C20,0 50,100 100,0 L100,100 Z"
              fill="currentColor"
            />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-8">
            Secure Your Legacy Today
          </h2>
          <p className="font-body text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto leading-relaxed">
            Connect directly with our senior wealth concierges to discuss your
            portfolio requirements and access exclusive allocations.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 signature-gradient text-on-primary-fixed px-10 py-5 rounded-sm font-label font-bold tracking-widest text-base hover:shadow-[0_8px_24px_rgba(118,90,0,0.3)] transition-all hover:-translate-y-1"
          >
            <span className="material-symbols-outlined">forum</span>
            WhatsApp Concierge
          </a>
          <p className="mt-6 font-label text-sm tracking-widest text-on-surface-variant uppercase">
            +62 856 4051 7664
          </p>
        </div>
      </section>

      {/* ── VVIP Testimonials ── */}
      <section className="py-24 md:py-32 px-6 md:px-16 bg-surface-container-lowest border-t border-outline-variant/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-6">
              VVIP Testimonials
            </h2>
            <div className="h-1 w-20 bg-primary-container mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bg-surface-container-low p-10 rounded-sm border border-outline-variant/20 hover:border-primary-container/50 transition-colors duration-500 flex flex-col h-full"
              >
                <span className="material-symbols-outlined text-primary-container text-4xl mb-6 opacity-80">
                  format_quote
                </span>
                <p className="font-headline text-xl text-on-surface leading-relaxed italic mb-8 flex-grow">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-6 mt-auto">
                  <img
                    alt={t.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-primary-container"
                    src={t.avatar}
                  />
                  <div>
                    <h4 className="font-headline font-bold text-lg text-on-surface">
                      {t.name}
                    </h4>
                    <p className="font-label text-sm tracking-widest text-primary-container uppercase mt-1">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
