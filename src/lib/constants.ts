export const WHATSAPP_NUMBER = '6285640517664';
export const WHATSAPP_DISPLAY = '0856-4051-7664';
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export function getWhatsAppLink(message?: string): string {
  if (message) {
    return `${WHATSAPP_LINK}?text=${encodeURIComponent(message)}`;
  }
  return WHATSAPP_LINK;
}

export const SITE_NAME = 'Antamas.id';
export const SITE_TAGLINE = 'The Digital Private Vault';
export const SITE_DESCRIPTION =
  'Experience the zenith of precious metals trading. Antamas.id offers curated access to investment-grade gold, silver, and diamonds through a bespoke digital concierge.';
export const SITE_URL = 'https://antamas.id';
