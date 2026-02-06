# 🫀 Associazione Battiti – Sito Web

Sito web ultra-moderno per **Associazione Battiti – AICCA**, dedicata al supporto di pazienti con cardiopatie congenite e delle loro famiglie, in collaborazione con l'Ospedale Monaldi di Napoli.

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Linguaggio**: TypeScript
- **Styling**: Tailwind CSS con design system personalizzato
- **Animazioni**: Framer Motion (scroll reveal, counters, hover effects)
- **Icone**: Lucide React
- **Font**: Inter + Plus Jakarta Sans (Google Fonts)

## 📁 Struttura Progetto

```
src/
├── app/                    # Pagine (App Router)
│   ├── page.tsx           # Homepage
│   ├── chi-siamo/         # Chi Siamo
│   ├── iniziative/        # Le Nostre Iniziative
│   ├── notizie/           # Notizie / Blog
│   ├── contatti/          # Contatti + Form
│   ├── dona/              # Pagina Donazioni
│   ├── iscriviti/         # Diventa Volontario
│   ├── reparti/           # Pagine Reparti
│   │   ├── cardiologia-pediatrica/
│   │   ├── cardiochirurgia-pediatrica/
│   │   └── centro-guch/
│   ├── layout.tsx         # Root Layout
│   └── globals.css        # Stili globali + Design System
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── home/              # Sezioni Homepage
│   └── ui/                # Componenti riutilizzabili
└── lib/                   # Utilities e costanti
    ├── constants.ts       # Dati sito, contatti, social
    ├── keywords.ts        # Parole chiave per corsivo automatico
    └── utils.ts           # Funzioni utility (cn)
```

## 🎨 Design System

- **Colori**: Rosa/Battiti (#E91E63), Terracotta (#D4A574), gradients
- **Glassmorphism**: Backdrop blur + trasparenze
- **Animazioni**: Scroll reveal, contatori, hover zoom, parallax
- **Responsive**: Mobile-first, breakpoints sm/md/lg/xl

## 🛠️ Comandi

```bash
# Installazione dipendenze
npm install

# Sviluppo locale
npm run dev

# Build produzione
npm run build

# Avvio produzione
npm start
```

## 📧 Contatti

- **Email**: info@associazionebattiti.it
- **Donazioni**: donazioni@associazionebattiti.it
- **Tel**: +39 339 56 96 293
- **Sede**: Via Servio Tullio 106, 80126 Napoli

## 📄 Licenza

© 2024-2025 Associazione Battiti – AICCA. Tutti i diritti riservati.
