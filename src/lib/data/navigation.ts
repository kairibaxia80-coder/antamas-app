export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Service', href: '/services' },
  { label: 'Gold', href: '/emas-antam' },
  { label: 'Silver', href: '/perak' },
  { label: 'Diamond', href: '/diamond' },
  { label: 'Blog', href: '/blog' },
];

export const footerLinks = {
  quickLinks: [
    { label: 'Terms of Service', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Vault Security', href: '#' },
    { label: 'Contact Us', href: '/contact' },
  ],
};
