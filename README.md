# TK Wedding Stories

Premium wedding photography & cinematography portfolio for **TK Wedding Stories** (Thrissur Karan / @thrissurkaranphotography).

## Stack

- React 19 + Vite 6
- React Router 7
- Pure CSS (editorial / cinematic design system)
- **Supabase** — database + photo storage for admin content

## Run locally

```bash
cd D:\tk-wedding-stories
npm install
cp .env.example .env
# Fill VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY (see SUPABASE.md)
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Admin + Supabase

1. Follow **[SUPABASE.md](./SUPABASE.md)** — run SQL, create Auth user
2. Login: **thrissurkaranphotography@gmail.com** / **tkadmin12345**
3. Open `/admin/login`

## Build

```bash
npm run build
npm run preview
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, intro, highlights, stories, categories, testimonials, Instagram, CTA |
| `/portfolio` | Filterable masonry gallery + lightbox |
| `/films` | Film/reel grid with modal player |
| `/about` | Photographer bio |
| `/contact` | Inquiry form (opens WhatsApp) + phone / IG |
| `/stories/:slug` | Individual wedding story pages |
| `/admin` | Content admin (Supabase-backed) |

## Contact

- Phone: +91 75939 04378
- Instagram: [@thrissurkaranphotography](https://www.instagram.com/thrissurkaranphotography)
- Locations: Kerala & Bangalore
