export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
  featured?: boolean;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'the-quiet-power-of-gold',
    title: 'The Quiet Power of Gold in a Noisy Market.',
    excerpt:
      'Why high-net-worth individuals are returning to the ultimate safe haven. A comprehensive analysis of physical gold\'s role in a modern, diversified portfolio.',
    category: 'Editorial Feature',
    readTime: '12 Min Read',
    date: 'Apr 15, 2026',
    author: {
      name: 'Alexander Sterling',
      role: 'Chief Investment Strategist',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBMHaP8CO_8XPcAGh2zhT5gG5WE5wBbhy4x41jSzH2-HHZqYGOdyrx9P3mS3HNTm2nmlJLBqMFxE-L07rFzZKgPsB1a_O3GFMARvJxSMziOsIo-meU3fFdPEFD3n-LpoCHb3p7G5ZlNTqP3TBkBV0OIzT9Nr7I59E6rkZP9oZmdtalol_jnSvuP1uQEqY0wtShoEt8NBUJxqw64rlQ09FNro4yZTFH8t1QUl6LtAjNNMmKKjiW2l6vgzOrzeS9OmqqhU8vb3dav9JAU',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAG7kXa6ooJbpjWGReAF3qAk1ky7HO_hR33xTYNuMVnY5bxLsu-UMbPYywyqf2eL3cB0xVDfx6sTzuzx9lkL46WyTMKRWMe_7S_6ZaRT1kk88mC45SGhwPQWl4IrMG4IAUvKcaj3mSNyTf5-LNxN7eZygX2LLHBX9OtmUsZsT1TsPV0yeaucgu6StsYIXXeS5fvAjtRdwbuunFf1xEK9Rp83HecS9NFvf-sbb7QrIk2l-J_OqVPU_Btbmz-hqBTlOjWX4k0Ly3vxxfX',
    featured: true,
  },
  {
    id: 2,
    slug: 'silver-vs-gold-portfolio',
    title: 'Silver vs Gold: Balancing the Precious Metals Portfolio',
    excerpt:
      'While gold offers stability, silver presents unique industrial upside. Discover how to weight these metals for optimal risk-adjusted returns in volatile environments.',
    category: 'Analysis',
    readTime: '5 Min Read',
    date: 'Apr 12, 2026',
    author: {
      name: 'Alexander Sterling',
      role: 'Chief Investment Strategist',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBMHaP8CO_8XPcAGh2zhT5gG5WE5wBbhy4x41jSzH2-HHZqYGOdyrx9P3mS3HNTm2nmlJLBqMFxE-L07rFzZKgPsB1a_O3GFMARvJxSMziOsIo-meU3fFdPEFD3n-LpoCHb3p7G5ZlNTqP3TBkBV0OIzT9Nr7I59E6rkZP9oZmdtalol_jnSvuP1uQEqY0wtShoEt8NBUJxqw64rlQ09FNro4yZTFH8t1QUl6LtAjNNMmKKjiW2l6vgzOrzeS9OmqqhU8vb3dav9JAU',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAThofEP8S2k9Zkzzb6iWJbq77vCh_6ghvjCuGRfxVi7E-cdhKTJO3LdN63wMoIe5AcO8-9QReihVgwDxOGygcl4xfTdsbccfdfO-yFgCVRKSRnm9qyE6KrJLuBZB3LmiU1FPh2Qu4Gz2VvyiJiTh1TOYOFeFdgwi--x0A0r9N3nk9_ZjwcWHNDOsRav00MZW5JdyKjAn1z9qdpfilnIKmMoxXJUGg73ekJ648ghPP6X8RWvN_h8907P-yEYMBqmyQ5eOHoruIqzvno',
  },
  {
    id: 3,
    slug: 'q3-macroeconomic-outlook',
    title: 'Q3 Macroeconomic Outlook: The Case for Physical Assets',
    excerpt:
      'As central banks pivot, the structural argument for tangible wealth preservation strengthens. A deep dive into the latest macroeconomic indicators.',
    category: 'Market Update',
    readTime: '8 Min Read',
    date: 'Apr 08, 2026',
    author: {
      name: 'Alexander Sterling',
      role: 'Chief Investment Strategist',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBMHaP8CO_8XPcAGh2zhT5gG5WE5wBbhy4x41jSzH2-HHZqYGOdyrx9P3mS3HNTm2nmlJLBqMFxE-L07rFzZKgPsB1a_O3GFMARvJxSMziOsIo-meU3fFdPEFD3n-LpoCHb3p7G5ZlNTqP3TBkBV0OIzT9Nr7I59E6rkZP9oZmdtalol_jnSvuP1uQEqY0wtShoEt8NBUJxqw64rlQ09FNro4yZTFH8t1QUl6LtAjNNMmKKjiW2l6vgzOrzeS9OmqqhU8vb3dav9JAU',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCqD8-ct0uRQNaONduOXAy5PLSz4nv7iATOOgiMJCvdhoqetSU-b2HBa-enyk2uWvFsi-GQk31GykEMtul4zEYDvdv1hApUKCqaYh8j46JytkCynRj3jxT3W6HNk_8DXqlcoEjlGW6xW2ccD9hOU3D8tO4BHSTnQ2R878QWtk63lf7aVO9AZnYBP6S4huqL7BhIFaJQGi8V_GwrwU3kyqPiUI3EbazXM8qP8lIqrbIM6Yk3RbTGwNAA6924i34h-SI54wGCj5J8nJ5A',
  },
  {
    id: 4,
    slug: 'how-to-start-gold-investment',
    title: 'How to Start Gold Investment: The Ultimate VVIP Guide',
    excerpt:
      'From understanding spot prices to securing private vault storage. The definitive framework for initiating your journey into physical gold ownership.',
    category: 'Masterclass',
    readTime: '15 Min Read',
    date: 'Apr 01, 2026',
    author: {
      name: 'Alexander Sterling',
      role: 'Chief Investment Strategist',
      avatar:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBMHaP8CO_8XPcAGh2zhT5gG5WE5wBbhy4x41jSzH2-HHZqYGOdyrx9P3mS3HNTm2nmlJLBqMFxE-L07rFzZKgPsB1a_O3GFMARvJxSMziOsIo-meU3fFdPEFD3n-LpoCHb3p7G5ZlNTqP3TBkBV0OIzT9Nr7I59E6rkZP9oZmdtalol_jnSvuP1uQEqY0wtShoEt8NBUJxqw64rlQ09FNro4yZTFH8t1QUl6LtAjNNMmKKjiW2l6vgzOrzeS9OmqqhU8vb3dav9JAU',
    },
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDNha0iEuzOmmEWgItA0F_Cz5NbL3rJOUrFeHYFKeYye6ps-1BBG1Gceyu_kb0K-fe3UK-POKebUsTamR3dbl9Alcr_YdXDqA3ItDnqo9vMqhDTqUpNeFDxNIlP1rsPJO2Wh1Hkwi1MtwqVoLW-ySY_5HP9iG9C8FdxK5YmRfbMpPuArZOUiTTL5WOBCwcbrWQAXnK6vC-lTgUFj9b76QFBk2x-eMgbo4cnYBhgdSxmVkyjBtfYYFGZpl4Dk1IX9hw75UbgeYWj8gk3',
  },
];
