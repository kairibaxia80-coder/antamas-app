import type { Metadata } from 'next';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Preserving Wealth, Securing Futures. Learn about Antamas.id — the trusted platform for precious metals trading with VVIP vault security.',
};

export default function AboutPage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 pr-0 md:pr-8">
          <p className="font-label text-sm tracking-widest text-primary uppercase">
            The Antamas Legacy
          </p>
          <h1 className="font-headline text-5xl md:text-6xl text-on-surface leading-tight">
            Preserving Wealth, <br />
            <span className="text-primary italic">Securing Futures.</span>
          </h1>
          <p className="font-body text-lg text-on-surface-variant leading-relaxed max-w-lg tracking-wide">
            For generations, gold has been the ultimate store of value. At
            Antamas.id, we fuse time-honored heritage with military-grade
            digital security to offer a VVIP vault experience unlike any other.
          </p>
          <div className="pt-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 signature-gradient text-on-primary-container font-medium px-8 py-4 rounded-sm hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>Contact Concierge</span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
        <div className="relative h-[500px] w-full rounded-sm surface-container-highest overflow-hidden">
          <img
            alt="Gold bars stacked elegantly"
            className="w-full h-full object-cover opacity-90 mix-blend-multiply"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-ItZAoYa9pfToL3Z3N1F6vPhn41rBlvdOLC_VIVGDNW2mwXFPWOsnxTW-7uj272zU7wOvP38rkR2d9T1ezDqy6I4QFxoqzNTjV3trErpDRQH45CXc_sgs5gDyrzNNZ3jc6r6g0nrD_ukLTbZ08W5q7dNidBo_o7DlrdiLHSCrb7HUnxYtaZmXBYVYQ7X6aQU7LBt219KtMhgGq9N-wOzobrMgijHlUb-bSNMIECFkh000Hz-mtPozasGmybWNU7AQZlqtWCfSOtnk"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
        </div>
      </section>

      {/* ── Security & Authenticity Bento ── */}
      <section className="bg-surface-container-low py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="font-headline text-4xl text-on-surface mb-4">
              Security &amp; Authenticity
            </h2>
            <p className="font-body text-on-surface-variant tracking-wide">
              Uncompromising standards for your peace of mind. Every asset is
              verified, insured, and protected by state-of-the-art vaulting
              protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: 'verified_user',
                iconBg: 'bg-tertiary-container',
                iconColor: 'text-on-tertiary-container',
                title: 'Certified Purity',
                desc: 'Every gram of gold is independently assayed and comes with a verifiable certificate of authenticity from recognized global refiners.',
                offset: false,
              },
              {
                icon: 'account_balance',
                iconBg: 'bg-primary-container',
                iconColor: 'text-on-primary-container',
                title: 'Vaulted Security',
                desc: 'Physical assets are stored in fully insured, military-grade vaults located in non-bank jurisdictions for maximum sovereignty.',
                offset: true,
              },
              {
                icon: 'enhanced_encryption',
                iconBg: 'bg-tertiary-container',
                iconColor: 'text-on-tertiary-container',
                title: 'Digital Sovereignty',
                desc: 'Your digital interface is protected by multi-signature encryption, ensuring only you have access to your portfolio.',
                offset: false,
              },
            ].map((card, i) => (
              <div
                key={i}
                className={`bg-surface-container-lowest p-10 rounded-sm whisper-shadow flex flex-col items-start border border-outline-variant/15 ${
                  card.offset ? 'md:mt-12' : ''
                }`}
              >
                <div
                  className={`${card.iconBg} rounded-full p-4 mb-6 ${card.iconColor}`}
                >
                  <span
                    className="material-symbols-outlined text-3xl"
                    style={{
                      fontVariationSettings: "'FILL' 1",
                    }}
                  >
                    {card.icon}
                  </span>
                </div>
                <h3 className="font-headline text-2xl text-on-surface mb-3">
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

      {/* ── Values Section ── */}
      <section className="py-24 px-6 md:px-16 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl text-on-surface mb-4">
              Our Core Values
            </h2>
            <div className="h-1 w-20 bg-primary-container mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: 'diamond', label: 'Integrity' },
              { icon: 'handshake', label: 'Professionalism' },
              { icon: 'shield', label: 'Security' },
              { icon: 'emoji_events', label: 'Excellence' },
            ].map((v, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 rounded-full bg-surface-container-high flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-container/20 transition-colors">
                  <span className="material-symbols-outlined text-primary text-3xl">
                    {v.icon}
                  </span>
                </div>
                <h3 className="font-headline text-lg text-on-surface font-semibold">
                  {v.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
