'use client';

import { useState, type FormEvent } from 'react';
import { WHATSAPP_LINK, WHATSAPP_DISPLAY, getWhatsAppLink } from '@/lib/constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = `Halo Antamas.id!\n\nNama: ${formData.name}\nEmail: ${formData.email}\nTelepon: ${formData.phone}\n\nPesan:\n${formData.message}`;
    window.open(getWhatsAppLink(msg), '_blank');
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className="py-16 px-6 md:px-16 bg-surface text-center">
        <p className="font-label text-sm tracking-widest text-primary uppercase mb-4">
          Get In Touch
        </p>
        <h1 className="font-headline text-5xl md:text-6xl text-on-surface mb-6">
          Contact Our <span className="text-primary italic">Concierge</span>
        </h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto">
          We are ready to assist you with any inquiries about precious metals
          investment, acquisitions, or vault services.
        </p>
      </section>

      {/* ── Contact Layout ── */}
      <section className="pb-24 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Form */}
          <div className="bg-surface-container-lowest p-10 rounded-sm whisper-shadow ghost-border">
            <h2 className="font-headline text-2xl text-on-surface mb-8">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { label: 'Full Name', key: 'name', type: 'text' },
                { label: 'Email Address', key: 'email', type: 'email' },
                { label: 'Phone Number', key: 'phone', type: 'tel' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="font-label text-xs tracking-widest uppercase text-on-surface-variant block mb-2">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required={field.key !== 'phone'}
                    className="w-full bg-transparent border-b border-outline py-3 text-sm font-body text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors"
                    placeholder={`Your ${field.label.toLowerCase()}`}
                    value={formData[field.key as keyof typeof formData]}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        [field.key]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
              <div>
                <label className="font-label text-xs tracking-widest uppercase text-on-surface-variant block mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-outline py-3 text-sm font-body text-on-surface placeholder:text-outline/50 focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
                />
              </div>
              <button
                type="submit"
                className="w-full signature-gradient text-on-primary font-label font-bold px-8 py-4 rounded-sm tracking-widest uppercase text-sm hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
              <p className="text-center text-sm text-on-surface-variant">
                Or chat directly:
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 bg-whatsapp text-white font-label font-bold px-8 py-4 rounded-sm tracking-widest uppercase text-sm hover:bg-whatsapp-dark transition-colors"
              >
                <span className="material-symbols-outlined text-lg">chat</span>
                Chat WhatsApp
              </a>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-surface-container-low p-10 rounded-sm ghost-border">
              <h2 className="font-headline text-2xl text-on-surface mb-8">
                Contact Information
              </h2>
              <div className="space-y-8">
                {[
                  {
                    icon: 'smartphone',
                    label: 'WhatsApp',
                    value: WHATSAPP_DISPLAY,
                    href: WHATSAPP_LINK,
                  },
                  {
                    icon: 'mail',
                    label: 'Email',
                    value: 'hello@antamas.id',
                    href: 'mailto:hello@antamas.id',
                  },
                  {
                    icon: 'schedule',
                    label: 'Operating Hours',
                    value: 'Mon — Sat, 09.00 — 17.00 WIB',
                  },
                  {
                    icon: 'location_on',
                    label: 'Office',
                    value: 'Jakarta, Indonesia',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary text-xl">
                        {item.icon}
                      </span>
                    </div>
                    <div>
                      <p className="font-label text-xs tracking-widest uppercase text-on-surface-variant mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body text-on-surface font-semibold hover:text-primary transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-body text-on-surface font-semibold">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-surface-container-highest rounded-sm h-64 flex items-center justify-center ghost-border">
              <div className="text-center">
                <span className="material-symbols-outlined text-outline text-5xl mb-2 block">
                  map
                </span>
                <p className="font-label text-sm text-on-surface-variant tracking-wider uppercase">
                  Jakarta, Indonesia
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
