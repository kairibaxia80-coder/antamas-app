import Link from 'next/link';
import { footerLinks } from '@/lib/data/navigation';
import { WHATSAPP_LINK } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-surface-container-high w-full border-t border-outline-variant/15">
      <div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 w-full max-w-7xl mx-auto gap-8">
        {/* Logo */}
        <div className="text-xl font-headline font-bold text-primary">
          Antamas.id
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6">
          {footerLinks.quickLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-label tracking-wide uppercase text-[10px] text-outline hover:text-primary underline underline-offset-4 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="font-label tracking-wide uppercase text-[10px] text-primary font-bold">
          © 2026 Antamas.id - The Digital Private Vault. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
