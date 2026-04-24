'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navLinks } from '@/lib/data/navigation';
import { WHATSAPP_LINK } from '@/lib/constants';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#fcfbdd]/90 backdrop-blur-md shadow-[0_40px_40px_rgba(28,29,11,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-headline font-bold text-primary"
          >
            Antamas.id
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-headline font-semibold tracking-tight transition-colors duration-300 ${
                    isActive
                      ? 'text-primary border-b-2 border-primary pb-1'
                      : 'text-outline hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block signature-gradient text-on-primary px-6 py-2.5 rounded-sm font-label font-bold tracking-wider text-sm hover:opacity-90 transition-opacity"
            >
              Invest Now
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-primary p-1"
              aria-label="Toggle menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom separator */}
        <div className="bg-surface-container-high h-[1px] w-full absolute bottom-0" />
      </nav>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-surface/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8 md:hidden">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-6 right-8 text-primary"
            aria-label="Close menu"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-2xl font-headline font-semibold tracking-tight transition-colors ${
                  isActive ? 'text-primary' : 'text-outline hover:text-primary'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 signature-gradient text-on-primary px-8 py-4 rounded-sm font-label font-bold tracking-wider text-sm"
          >
            Invest Now
          </a>
        </div>
      )}
    </>
  );
}
