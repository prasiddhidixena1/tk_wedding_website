/* Demo media curated for cinematic Indian wedding aesthetic.
   Replace with live Instagram / thrissurkaran.com assets when available. */

const u = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const site = {
  name: 'TK Wedding Stories',
  photographer: 'Thrissur Karan',
  photographerFull: 'Krishnaprasad (Thrissur Karan)',
  handle: '@thrissurkaranphotography',
  handleAlt: '@tkweddingstories',
  phone: '7593904378',
  phoneDisplay: '+91 75939 04378',
  whatsapp: '917593904378',
  instagram: 'https://www.instagram.com/thrissurkaranphotography',
  locations: 'Kerala & Bangalore',
  email: 'hello@tkweddingstories.com',
  tagline: 'Candid. Timeless. Storytelling-driven.',
  meta: {
    home: {
      title: 'TK Wedding Stories | Kerala & Bangalore Wedding Photography',
      description:
        'Premium wedding photography & cinematography by Thrissur Karan. Candid, timeless love stories across Kerala, Bangalore & beyond.',
    },
    portfolio: {
      title: 'Portfolio | TK Wedding Stories',
      description:
        'Browse wedding, pre-wedding, destination & candid photography by TK Wedding Stories.',
    },
    films: {
      title: 'Films & Reels | TK Wedding Stories',
      description:
        'Cinematic wedding films and Instagram reels by Thrissur Karan.',
    },
    about: {
      title: 'About | TK Wedding Stories',
      description:
        'Meet Krishnaprasad — Thrissur Karan — wedding photographer based in Kerala & Bangalore.',
    },
    contact: {
      title: 'Contact | TK Wedding Stories',
      description:
        'Book your wedding photography with TK Wedding Stories. WhatsApp, call or inquire online.',
    },
  },
}

export const heroMedia = {
  image: u('photo-1519741497674-611481863552', 2400),
  imageMobile: u('photo-1519741497674-611481863552', 900),
  video:
    'https://cdn.coverr.co/videos/coverr-a-couple-walking-on-the-beach-5633/1080p.mp4',
}

export const categories = [
  {
    id: 'wedding',
    label: 'Wedding',
    cover: u('photo-1583939003579-730e3918a45a', 1200),
    blurb: 'Ceremonies, rituals & celebrations',
  },
  {
    id: 'pre-wedding',
    label: 'Pre-Wedding',
    cover: u('photo-1522673607200-164d1b6ce486', 1200),
    blurb: 'Intimate couple sessions before the big day',
  },
  {
    id: 'destination',
    label: 'Destination',
    cover: u('photo-1465495976277-4387d4b0b4c6', 1200),
    blurb: 'Travel weddings across India & beyond',
  },
  {
    id: 'candid',
    label: 'Candid',
    cover: u('photo-1460978812857-470ed1c77af0', 1200),
    blurb: 'Unscripted glances, laughter & emotion',
  },
]

export const portfolio = [
  {
    id: 1,
    src: u('photo-1519741497674-611481863552', 1400),
    srcSet: `${u('photo-1519741497674-611481863552', 600)} 600w, ${u('photo-1519741497674-611481863552', 1000)} 1000w, ${u('photo-1519741497674-611481863552', 1400)} 1400w`,
    alt: 'Bride and groom embracing during golden hour',
    category: 'wedding',
    tall: true,
  },
  {
    id: 2,
    src: u('photo-1606800052052-a08af7148866', 1400),
    srcSet: `${u('photo-1606800052052-a08af7148866', 600)} 600w, ${u('photo-1606800052052-a08af7148866', 1400)} 1400w`,
    alt: 'Wedding rings on soft fabric detail',
    category: 'candid',
    tall: false,
  },
  {
    id: 3,
    src: u('photo-1583939003579-730e3918a45a', 1400),
    srcSet: `${u('photo-1583939003579-730e3918a45a', 600)} 600w, ${u('photo-1583939003579-730e3918a45a', 1400)} 1400w`,
    alt: 'Bride in traditional attire looking away',
    category: 'wedding',
    tall: true,
  },
  {
    id: 4,
    src: u('photo-1522673607200-164d1b6ce486', 1400),
    srcSet: `${u('photo-1522673607200-164d1b6ce486', 600)} 600w, ${u('photo-1522673607200-164d1b6ce486', 1400)} 1400w`,
    alt: 'Couple walking hand in hand outdoors',
    category: 'pre-wedding',
    tall: false,
  },
  {
    id: 5,
    src: u('photo-1465495976277-4387d4b0b4c6', 1400),
    srcSet: `${u('photo-1465495976277-4387d4b0b4c6', 600)} 600w, ${u('photo-1465495976277-4387d4b0b4c6', 1400)} 1400w`,
    alt: 'Destination wedding ceremony under floral arch',
    category: 'destination',
    tall: true,
  },
  {
    id: 6,
    src: u('photo-1511285560929-80b456fe0c09', 1400),
    srcSet: `${u('photo-1511285560929-80b456fe0c09', 600)} 600w, ${u('photo-1511285560929-80b456fe0c09', 1400)} 1400w`,
    alt: 'Guests celebrating with confetti',
    category: 'candid',
    tall: false,
  },
  {
    id: 7,
    src: u('photo-1591604466107-ec97de577aff', 1400),
    srcSet: `${u('photo-1591604466107-ec97de577aff', 600)} 600w, ${u('photo-1591604466107-ec97de577aff', 1400)} 1400w`,
    alt: 'Couple portrait in soft natural light',
    category: 'pre-wedding',
    tall: true,
  },
  {
    id: 8,
    src: u('photo-1520854221256-17451cc331bf', 1400),
    srcSet: `${u('photo-1520854221256-17451cc331bf', 600)} 600w, ${u('photo-1520854221256-17451cc331bf', 1400)} 1400w`,
    alt: 'Bride adjusting veil before ceremony',
    category: 'wedding',
    tall: false,
  },
  {
    id: 9,
    src: u('photo-1460978812857-470ed1c77af0', 1400),
    srcSet: `${u('photo-1460978812857-470ed1c77af0', 600)} 600w, ${u('photo-1460978812857-470ed1c77af0', 1400)} 1400w`,
    alt: 'Candid laugh shared between newlyweds',
    category: 'candid',
    tall: true,
  },
  {
    id: 10,
    src: u('photo-1507504031003-b417219a0fdd', 1400),
    srcSet: `${u('photo-1507504031003-b417219a0fdd', 600)} 600w, ${u('photo-1507504031003-b417219a0fdd', 1400)} 1400w`,
    alt: 'Luxury destination wedding tablescape',
    category: 'destination',
    tall: false,
  },
  {
    id: 11,
    src: u('photo-1546032996-6dfacbacbf3f', 1400),
    srcSet: `${u('photo-1546032996-6dfacbacbf3f', 600)} 600w, ${u('photo-1546032996-6dfacbacbf3f', 1400)} 1400w`,
    alt: 'Floral bridal bouquet close-up',
    category: 'wedding',
    tall: false,
  },
  {
    id: 12,
    src: u('photo-1537633552985-df8429e8048b', 1400),
    srcSet: `${u('photo-1537633552985-df8429e8048b', 600)} 600w, ${u('photo-1537633552985-df8429e8048b', 1400)} 1400w`,
    alt: 'Couple silhouette at sunset',
    category: 'pre-wedding',
    tall: true,
  },
  {
    id: 13,
    src: u('photo-1519225421980-715cb0215aed', 1400),
    srcSet: `${u('photo-1519225421980-715cb0215aed', 600)} 600w, ${u('photo-1519225421980-715cb0215aed', 1400)} 1400w`,
    alt: 'Wedding reception dance floor moment',
    category: 'candid',
    tall: false,
  },
  {
    id: 14,
    src: u('photo-1478146896981-b80fe463b330', 1400),
    srcSet: `${u('photo-1478146896981-b80fe463b330', 600)} 600w, ${u('photo-1478146896981-b80fe463b330', 1400)} 1400w`,
    alt: 'Beachside destination wedding portrait',
    category: 'destination',
    tall: true,
  },
  {
    id: 15,
    src: u('photo-1487412912498-0447578fccaa', 1400),
    srcSet: `${u('photo-1487412912498-0447578fccaa', 600)} 600w, ${u('photo-1487412912498-0447578fccaa', 1400)} 1400w`,
    alt: 'Getting ready bridal detail shot',
    category: 'wedding',
    tall: false,
  },
  {
    id: 16,
    src: u('photo-1494774157364-be4cfc0a0a23', 1400),
    srcSet: `${u('photo-1494774157364-be4cfc0a0a23', 600)} 600w, ${u('photo-1494774157364-be4cfc0a0a23', 1400)} 1400w`,
    alt: 'Intimate couple portrait session',
    category: 'pre-wedding',
    tall: false,
  },
]

export const featuredHighlights = portfolio.slice(0, 8)

export const stories = [
  {
    slug: 'ananya-arjun-kerala',
    couple: 'Ananya & Arjun',
    location: 'Kerala Backwaters',
    locationTag: 'Kerala Backwaters Wedding',
    date: 'December 2024',
    cover: u('photo-1519741497674-611481863552', 1600),
    hero: u('photo-1519741497674-611481863552', 2200),
    category: 'wedding',
    excerpt:
      'A serene backwaters celebration — soft light, temple bells, and quiet glances across the water.',
    narrative:
      'Ananya and Arjun chose the calm of Kerala’s backwaters for their vows. From the morning rituals to the quiet boat ride at dusk, every frame was guided by light and emotion — never forced poses. This is the kind of day we live for: intimate, rooted, and deeply felt.',
    gallery: [
      u('photo-1519741497674-611481863552', 1400),
      u('photo-1583939003579-730e3918a45a', 1400),
      u('photo-1546032996-6dfacbacbf3f', 1400),
      u('photo-1520854221256-17451cc331bf', 1400),
      u('photo-1460978812857-470ed1c77af0', 1400),
      u('photo-1606800052052-a08af7148866', 1400),
    ],
  },
  {
    slug: 'meera-vikram-bangalore',
    couple: 'Meera & Vikram',
    location: 'Bangalore',
    locationTag: 'Bangalore Garden Wedding',
    date: 'February 2025',
    cover: u('photo-1465495976277-4387d4b0b4c6', 1600),
    hero: u('photo-1465495976277-4387d4b0b4c6', 2200),
    category: 'wedding',
    excerpt:
      'A lush garden wedding in Bangalore — florals, laughter, and a night that felt like cinema.',
    narrative:
      'Meera and Vikram’s Bangalore garden wedding was all warmth and energy. We stayed close to the unscripted — cousins teasing, parents tearing up, the first dance under string lights. A modern celebration with classic heart.',
    gallery: [
      u('photo-1465495976277-4387d4b0b4c6', 1400),
      u('photo-1511285560929-80b456fe0c09', 1400),
      u('photo-1519225421980-715cb0215aed', 1400),
      u('photo-1507504031003-b417219a0fdd', 1400),
      u('photo-1522673607200-164d1b6ce486', 1400),
      u('photo-1591604466107-ec97de577aff', 1400),
    ],
  },
  {
    slug: 'priya-rahul-destination',
    couple: 'Priya & Rahul',
    location: 'Goa',
    locationTag: 'Goa Destination Wedding',
    date: 'November 2024',
    cover: u('photo-1478146896981-b80fe463b330', 1600),
    hero: u('photo-1478146896981-b80fe463b330', 2200),
    category: 'destination',
    excerpt:
      'Salt air, barefoot vows, and a sunset that painted everything gold.',
    narrative:
      'Priya and Rahul traded ballrooms for the coast. Their destination wedding in Goa was cinematic without trying — wind in the veil, barefoot walks, and a reception that spilled into the night. We chased the light until it left.',
    gallery: [
      u('photo-1478146896981-b80fe463b330', 1400),
      u('photo-1537633552985-df8429e8048b', 1400),
      u('photo-1494774157364-be4cfc0a0a23', 1400),
      u('photo-1519741497674-611481863552', 1400),
      u('photo-1460978812857-470ed1c77af0', 1400),
      u('photo-1522673607200-164d1b6ce486', 1400),
    ],
  },
  {
    slug: 'divya-sidharth-guruvayoor',
    couple: 'Divya & Sidharth',
    location: 'Guruvayoor, Kerala',
    locationTag: 'Guruvayoor Temple Wedding',
    date: 'January 2025',
    cover: u('photo-1583939003579-730e3918a45a', 1600),
    hero: u('photo-1583939003579-730e3918a45a', 2200),
    category: 'wedding',
    excerpt:
      'A traditional temple wedding — sacred rituals, soft light, and quiet devotion.',
    narrative:
      'Divya and Sidharth’s Guruvayoor wedding was rooted in tradition. We photographed with reverence — the oil lamps, the exchange of garlands, the tears that needed no caption. Timeless Kerala, told honestly.',
    gallery: [
      u('photo-1583939003579-730e3918a45a', 1400),
      u('photo-1487412912498-0447578fccaa', 1400),
      u('photo-1546032996-6dfacbacbf3f', 1400),
      u('photo-1520854221256-17451cc331bf', 1400),
      u('photo-1606800052052-a08af7148866', 1400),
      u('photo-1519741497674-611481863552', 1400),
    ],
  },
]

export const films = [
  {
    id: 'f1',
    title: 'Ananya & Arjun — Kerala Film',
    thumb: u('photo-1519741497674-611481863552', 1000),
    video:
      'https://cdn.coverr.co/videos/coverr-a-couple-walking-on-the-beach-5633/1080p.mp4',
    duration: '3:42',
    type: 'Film',
  },
  {
    id: 'f2',
    title: 'Meera & Vikram — Garden Highlights',
    thumb: u('photo-1465495976277-4387d4b0b4c6', 1000),
    video:
      'https://cdn.coverr.co/videos/coverr-bride-and-groom-dancing-5484/1080p.mp4',
    duration: '2:18',
    type: 'Reel',
  },
  {
    id: 'f3',
    title: 'Priya & Rahul — Goa Sunset',
    thumb: u('photo-1478146896981-b80fe463b330', 1000),
    video:
      'https://cdn.coverr.co/videos/coverr-couple-holding-hands-on-the-beach-1084/1080p.mp4',
    duration: '1:05',
    type: 'Reel',
  },
  {
    id: 'f4',
    title: 'Getting Ready — Soft Morning Light',
    thumb: u('photo-1487412912498-0447578fccaa', 1000),
    video:
      'https://cdn.coverr.co/videos/coverr-preparing-for-the-wedding-day-5638/1080p.mp4',
    duration: '0:58',
    type: 'Reel',
  },
  {
    id: 'f5',
    title: 'Divya & Sidharth — Temple Story',
    thumb: u('photo-1583939003579-730e3918a45a', 1000),
    video:
      'https://cdn.coverr.co/videos/coverr-a-couple-walking-on-the-beach-5633/1080p.mp4',
    duration: '4:10',
    type: 'Film',
  },
  {
    id: 'f6',
    title: 'Behind the Lens — Reception Night',
    thumb: u('photo-1519225421980-715cb0215aed', 1000),
    video:
      'https://cdn.coverr.co/videos/coverr-bride-and-groom-dancing-5484/1080p.mp4',
    duration: '1:22',
    type: 'Reel',
  },
]

export const testimonials = [
  {
    id: 1,
    quote:
      'Karan didn’t just photograph our wedding — he felt it with us. Every candid glance, every quiet tear is in our album. Pure magic.',
    couple: 'Ananya & Arjun',
    location: 'Kerala',
  },
  {
    id: 2,
    quote:
      'From the first call to the final gallery, TK Wedding Stories was effortless. The films still make us cry. Highly recommend for Bangalore weddings.',
    couple: 'Meera & Vikram',
    location: 'Bangalore',
  },
  {
    id: 3,
    quote:
      'We wanted something cinematic without being staged. Karan delivered exactly that — timeless, honest, and so us.',
    couple: 'Priya & Rahul',
    location: 'Goa',
  },
  {
    id: 4,
    quote:
      'Our Guruvayoor wedding was sacred and intimate. He captured the rituals with such respect and beauty. Forever grateful.',
    couple: 'Divya & Sidharth',
    location: 'Guruvayoor',
  },
]

export const press = [
  { label: 'Weddings Captured', value: '200+' },
  { label: 'Years Behind the Lens', value: '8+' },
  { label: 'Cities & Destinations', value: '25+' },
  { label: 'Couple Love Notes', value: '5★' },
]

export const instagramPosts = [
  {
    id: 'ig1',
    src: u('photo-1519741497674-611481863552', 800),
    alt: 'Instagram — wedding embrace',
    href: 'https://www.instagram.com/thrissurkaranphotography',
  },
  {
    id: 'ig2',
    src: u('photo-1583939003579-730e3918a45a', 800),
    alt: 'Instagram — bridal portrait',
    href: 'https://www.instagram.com/thrissurkaranphotography',
  },
  {
    id: 'ig3',
    src: u('photo-1522673607200-164d1b6ce486', 800),
    alt: 'Instagram — couple walk',
    href: 'https://www.instagram.com/thrissurkaranphotography',
  },
  {
    id: 'ig4',
    src: u('photo-1465495976277-4387d4b0b4c6', 800),
    alt: 'Instagram — garden ceremony',
    href: 'https://www.instagram.com/thrissurkaranphotography',
  },
  {
    id: 'ig5',
    src: u('photo-1478146896981-b80fe463b330', 800),
    alt: 'Instagram — destination beach',
    href: 'https://www.instagram.com/thrissurkaranphotography',
  },
  {
    id: 'ig6',
    src: u('photo-1511285560929-80b456fe0c09', 800),
    alt: 'Instagram — celebration moment',
    href: 'https://www.instagram.com/thrissurkaranphotography',
  },
]

export const about = {
  bio: `Hey, I'm Krishnaprasad — most people know me as Thrissur Karan. Born in Thrissur, now based between Kerala and Bangalore with a camera always close. TK Wedding Stories began because I’m obsessed with the tiny, unscripted moments: a shy smile, a stolen glance, a random giggle between vows.`,
  philosophy: `Photography for me is about the details that get lost in the rush of a wedding day. Whether I’m shooting a traditional temple ceremony in Guruvayoor or a modern garden celebration in Bangalore, I stay in the background to catch what feels real — so you remember how the day felt, not just how it looked.`,
  portrait: u('photo-1507003211169-0a1dd7228f2d', 1000),
  achievements: [
    '200+ weddings documented across India & abroad',
    'Featured work spanning Kerala, Bangalore, Goa & Dubai',
    'Specialist in candid storytelling & cinematic films',
    'Serving couples from intimate temple weddings to destination celebrations',
  ],
}
