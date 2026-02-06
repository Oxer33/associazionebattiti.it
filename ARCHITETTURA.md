# 🏗️ ARCHITETTURA DEL PROGETTO – Associazione Battiti

## Panoramica

Sito web moderno costruito con **Next.js 14+ App Router**, **TypeScript**, **Tailwind CSS** e **Framer Motion**.
Architettura modulare, component-based, con separazione netta tra logica, presentazione e dati.

---

## Stack Tecnologico

| Tecnologia | Versione | Scopo |
|---|---|---|
| Next.js | 14.2.x | Framework React con SSR/SSG |
| React | 18.3.x | UI Library |
| TypeScript | 5.x | Tipizzazione statica |
| Tailwind CSS | 3.4.x | Utility-first CSS |
| Framer Motion | 11.x | Animazioni |
| Lucide React | 0.460.x | Icone |
| clsx + tailwind-merge | latest | Merge classi CSS |

---

## Struttura Directory

```
associazione-battiti/
├── src/
│   ├── app/                         # 🔹 PAGINE (Next.js App Router)
│   │   ├── layout.tsx              # Root layout (fonts, metadata, Navbar, Footer)
│   │   ├── page.tsx                # Homepage
│   │   ├── globals.css             # Stili globali + design tokens
│   │   ├── chi-siamo/page.tsx      # ✅ Pagina Chi Siamo
│   │   ├── iniziative/page.tsx     # ✅ Pagina Iniziative
│   │   ├── notizie/page.tsx        # ✅ Pagina Notizie (con filtri)
│   │   ├── contatti/page.tsx       # ✅ Pagina Contatti (form + mappa)
│   │   ├── dona/page.tsx           # ✅ Pagina Donazioni (form completo)
│   │   ├── iscriviti/page.tsx      # ✅ Diventa Volontario (form)
│   │   └── reparti/               # ✅ Pagine Reparti
│   │       ├── cardiologia-pediatrica/page.tsx
│   │       ├── cardiochirurgia-pediatrica/page.tsx
│   │       └── centro-guch/page.tsx
│   │
│   ├── components/                  # 🔹 COMPONENTI
│   │   ├── layout/                 # Layout globali
│   │   │   ├── Navbar.tsx          # Navbar sticky con blur + mega menu
│   │   │   └── Footer.tsx          # Footer con CTA donazione
│   │   ├── home/                   # Sezioni Homepage
│   │   │   ├── HeroSection.tsx     # Hero full-screen con overlay
│   │   │   ├── MissionSection.tsx  # Split-screen missione
│   │   │   ├── StatsSection.tsx    # Contatori animati
│   │   │   ├── ActionsSection.tsx  # 3 azioni principali
│   │   │   └── NewsSection.tsx     # Ultime notizie
│   │   └── ui/                     # Componenti riutilizzabili
│   │       ├── ScrollReveal.tsx    # Animazione scroll (Framer Motion)
│   │       ├── AnimatedCounter.tsx # Contatore numerico animato
│   │       └── KeywordText.tsx     # Auto-corsivo parole chiave
│   │
│   └── lib/                         # 🔹 UTILITIES & DATI
│       ├── constants.ts            # Config sito, contatti, nav, stats, news
│       ├── keywords.ts             # Lista parole chiave + funzione detect
│       └── utils.ts                # cn() per merge classi CSS
│
├── tailwind.config.ts               # Design system Tailwind personalizzato
├── next.config.mjs                  # Config Next.js (immagini remote)
├── tsconfig.json                    # Config TypeScript
├── postcss.config.mjs               # PostCSS + Tailwind + Autoprefixer
├── package.json                     # Dipendenze e script
├── .gitignore                       # File ignorati da Git
├── .eslintrc.json                   # Config ESLint
└── README.md                        # Documentazione progetto
```

---

## Pattern Architetturali

### 1. Component Composition
Ogni pagina è composta da sezioni modulari importate come componenti.

### 2. Design System Centralizzato
Colori, font, spacing e animazioni definiti in `tailwind.config.ts` e `globals.css`.

### 3. Keyword Auto-Highlight
Il componente `KeywordText` rileva automaticamente parole chiave mediche e le rende in corsivo.

### 4. Scroll-Triggered Animations
`ScrollReveal` wrapper usa Framer Motion per animazioni al scroll (fade, slide, scale).

### 5. Static Generation
Tutte le pagine sono pre-renderizzate staticamente (SSG) per performance ottimali.

---

## Cosa è stato fatto ✅

- [x] Setup progetto Next.js 14+ con TypeScript
- [x] Design system personalizzato (Tailwind CSS)
- [x] Componenti base (Navbar, Footer, ScrollReveal, KeywordText, AnimatedCounter)
- [x] Homepage completa (Hero, Mission, Stats, Actions, News)
- [x] Pagina Chi Siamo (timeline, valori, CTA)
- [x] Pagina Iniziative (6 card con icone)
- [x] Pagina Notizie (filtri, ricerca, card grid)
- [x] Pagina Contatti (form, mappa, social)
- [x] Pagina Dona Ora (form donazione completo)
- [x] Pagina Iscriviti (form volontariato)
- [x] 3 Pagine Reparti (Cardiologia, Cardiochirurgia, GUCH)
- [x] Build produzione OK
- [x] .gitignore, README, ARCHITETTURA

## Cosa manca 🔲

- [ ] Integrazione CMS (Sanity.io / Contentful) per contenuti dinamici
- [ ] Integrazione gateway pagamento reale (Stripe / PayPal) per donazioni
- [ ] Backend form contatti (API route o servizio email)
- [ ] Immagini reali dell'associazione (sostituire placeholder Unsplash)
- [ ] Schema.org structured data per SEO avanzato
- [ ] PWA service worker (opzionale)
- [ ] Google Analytics 4 / Plausible analytics
- [ ] Test end-to-end (Playwright)
- [ ] Pagina 404 personalizzata
- [ ] Sitemap.xml e robots.txt
- [ ] Ottimizzazione Lighthouse (target 90+)
