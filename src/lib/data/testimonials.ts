export interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'Antamas provides an unparalleled level of discretion and efficiency. Their concierge service is essential for managing significant physical asset portfolios with confidence.',
    name: 'Alexander R.',
    role: 'Chief Investment Officer',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuACXvTRRlFKLbXO6KBzg-bOgsFu4A04Tmaor6nCSWZ42y6Tf0XhZoB-OdyrOWAYdTOi8LSTQy2hSOpJFlH-iB9Ugoucc8fq8VG5r905DdOOk9HEc3Ydt4IIxKu8r4or2KlapwxaRgvYEVDwRECZaxwBBhlHrtZfL98l0gEydGByUh1jhMBE2oovnbrIFzqE6RE2N8JQV-of5vVgeSCsabcXDdLLowuEtGHyVqINOQupVF_LvKL6kjw50VXt81I28uIscAewyQNJN9WU',
  },
  {
    id: 2,
    quote:
      'The meticulous attention to detail and highly secure vaulting facilities give me absolute peace of mind. A truly premium service designed for serious collectors.',
    name: 'Eleanor V.',
    role: 'Private Collector',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC1ldLdPRtJyua60pIDoVwMo3onv0FN-_WrkNNKlzoFbzHq5Lo0l6VrjEeKX47SMH43WP5zVCrm1Yvj7B3I2H1mK3UuoHnAWoPUAt--8w-0wCEifBXoDg-K0Gblzud1zEyhmrfAwWmzoQk_Pj_JIGLnvQpDCmgXvr7lRk8he-67h6qZYOQtjJ3gqMvwEwycW2FZxlo5QSDIbPDsn5cpKxFwP6nb3JJHPbl1zk_OSJf3vV2U42YE3yIsYkjq3XLr0nv9RMbjIZyikn_E',
  },
];
