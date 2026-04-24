import type { Metadata } from 'next';
import { WHATSAPP_LINK } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Bespoke Gold Services — Experience unparalleled excellence in precious metals trading. Acquisition, liquidation, and private vault services by Antamas.id.',
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero Section ── */}
      <section className="pt-8 pb-0 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 space-y-6">
            <h1 className="font-headline text-5xl md:text-6xl text-primary leading-tight">
              Bespoke Gold Services
            </h1>
            <p className="font-body text-lg text-on-surface-variant tracking-[0.02em] max-w-lg">
              Experience unparalleled excellence in precious metals trading. We
              offer curated services for acquiring, liquidating, and securing
              your wealth with absolute discretion.
            </p>
          </div>
          <div className="md:w-1/2 relative">
            <div className="aspect-[4/3] rounded-sm bg-surface-container-low overflow-hidden">
              <img
                alt="Gold bars with studio lighting"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDATCFj3HQiVQx2l0zIh0BXaiVHrBCGiKoKa3-pjBw5gupFrS9_DR9kNzD34nUsjQcU1G301lsZl99gEhnjncIl6CtiTjjldJIcW9AtOeUFsVQETLWSoJATZcAAdyU2kPCBxHDIzW0GbiVDXd9CgGTxKRtmsAIEVVSskFSsP_d_MJan-XK_1H_2XlkcLHs_3tnZgdNlWcRA_F1TWOFDxSS5geP8rYUyuXFWeL_G1d03BrrwtDLXQ6KuMKptNCJZYSuv95nIQO15F3Oa"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {[
            {
              icon: 'shopping_basket',
              title: 'Acquisition',
              desc: 'Procure certified investment-grade gold bars and coins. Our direct refinery access ensures competitive pricing and guaranteed authenticity for every piece.',
              image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDgm0kg26qUdwWNTNrlb-xWxvPoUwfsi2O74PmoHeVpJDvt_zmqU6MjTHsFGamJdPaThRRp1SyEanGdJu9bxDrd-qUuDEM1-j-e77NSTg7O-NeseP8vpYAAmwZHgQxUMSyJ9Nj6c-g5_Zxa93ZObxOjmv2M7QxnWd6JUK-N6N8a1MmixMY2FPCqN9xbt37Maq_tqK8GLq5SWPr8-0WbspHoot8jHkyELZpHXMeMOpSrFlJ0xBJbVc05d92A014DogJZ2-m2Hm7t1qBs',
            },
            {
              icon: 'payments',
              title: 'Liquidation',
              desc: 'Seamless and discreet liquidation of your precious metal assets. We offer transparent valuation based on real-time market spot prices with immediate settlement.',
              image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuCS28Oo2ssr4L_UhsSvrm-UDGzyuMnZ79Hb0g1mT0LW-TApASE1ciLWJIS-u1HTC_LDZervAlYrV6xPB4Ipu8t5oqnxnmtRu50LIw8MgsBoQJQ_VIM1Qse_3hQ6v7h6L4GQ3i60MED7WQwABijUqrP-ynCKNIh_k6ST0fAXvs58cUwkcXhpvNaZJHHKeUbqtnlK79M_UsgeQsRvsccQrCFMGziVjZpPywkrN5VmRsu18I0w2bq9GNp98oiQohqODpGgUoGWUncqq3KD',
            },
            {
              icon: 'lock',
              title: 'Private Vault',
              desc: 'State-of-the-art secure storage facilities. Fully insured, segregated, and audited regularly to provide ultimate peace of mind for your high-value physical assets.',
              image:
                'https://lh3.googleusercontent.com/aida-public/AB6AXuCke_oJnqtYWbkjXBaDdBILknZMzAYo_j8V3OLJODi9367FArGUWoN_BhISoRPGqkavRgbG4KCt3BlWmLAW-fN7CLCLCI_9sQojlonEOxAHlLRK2EsI0o4Hq3I5mDgiZquyN0U2SsTdYUOIHI42aeGTGqBBv_9YmDyeVrt0X_5ky-Q6Oh1LQCrOO0ogNOPhPBilrRBllyTAcswcXuRGTPBYcsO7eFJq9IS5WB7glA6l0TfXZZ5R37GgGgms7vdGWKvSBJycI2fRdOds',
            },
          ].map((service, i) => (
            <div
              key={i}
              className="bg-surface-container-lowest p-10 rounded-sm whisper-shadow hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary text-2xl">
                  {service.icon}
                </span>
              </div>
              <h3 className="font-headline text-2xl text-primary mb-4">
                {service.title}
              </h3>
              <p className="font-body text-on-surface-variant tracking-[0.02em] mb-8">
                {service.desc}
              </p>
              <div className="aspect-video bg-surface-container-low rounded-sm overflow-hidden">
                <img
                  alt={service.title}
                  className="w-full h-full object-cover"
                  src={service.image}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto pb-24">
        <div className="bg-surface-container-high rounded-sm p-12 md:p-20 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="font-headline text-4xl text-primary">
              Engage Our Concierge
            </h2>
            <p className="font-body text-lg text-on-surface-variant tracking-[0.02em]">
              For bespoke inquiries, large-volume transactions, or personalized
              wealth structuring, connect directly with our private client team.
            </p>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 signature-gradient text-on-primary font-label px-8 py-4 rounded-sm tracking-widest hover:brightness-110 transition-all duration-300"
            >
              <span>WHATSAPP CONCIERGE</span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </a>
          </div>
          {/* Decorative blurs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-tertiary-container rounded-full blur-3xl opacity-20 translate-y-1/3 -translate-x-1/4" />
        </div>
      </section>
    </>
  );
}
