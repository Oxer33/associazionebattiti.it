// =============================================================================
// COSTANTI - Associazione Battiti
// Dati statici del sito: navigazione, contatti, social, etc.
// =============================================================================

// --- INFORMAZIONI ASSOCIAZIONE ---
export const SITE_CONFIG = {
  name: "Associazione Battiti",
  fullName: "Battiti – AICCA",
  tagline: "Vicini ai cuori che soffrono",
  motto: "'O ssaje comme fa 'o core!",
  description:
    "Associazione di supporto ai pazienti cardiopatici congeniti e alle famiglie | Ospedale Monaldi di Napoli",
  url: "https://www.associazionebattiti.it",
  foundedYear: 2024,
  cf: "95346210636",
} as const;

// --- CONTATTI ---
export const CONTACTS = {
  email: "info@associazionebattiti.it",
  emailDonazioni: "donazioni@associazionebattiti.it",
  phone: "+39 339 56 96 293",
  phoneFormatted: "+39 339 56 96 293",
  address: "Via Servio Tullio 106, 80126 Napoli",
  googleMapsUrl:
    "https://maps.google.com/?cid=17857655979217738252",
} as const;

// --- SOCIAL MEDIA ---
export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/associazionebattiti.it",
  instagram: "https://www.instagram.com/associazionebattiti.it",
  linkedin: "https://www.linkedin.com/company/associazionebattiti",
} as const;

// --- NAVIGAZIONE PRINCIPALE ---
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Scopri di più",
    href: "#",
    children: [
      {
        label: "L'associazione",
        href: "#",
        children: [
          { label: "Chi Siamo", href: "/chi-siamo" },
          { label: "Le nostre priorità", href: "/priorita" },
          { label: "Iscriviti", href: "/iscriviti" },
          { label: "Contattaci", href: "/contatti" },
        ],
      },
      {
        label: "I reparti",
        href: "#",
        children: [
          { label: "Cardiologia Pediatrica", href: "/reparti/cardiologia-pediatrica" },
          { label: "Cardiochirurgia Pediatrica", href: "/reparti/cardiochirurgia-pediatrica" },
          { label: "Il centro GUCH", href: "/reparti/centro-guch" },
        ],
      },
      {
        label: "Patologie",
        href: "/patologie",
      },
    ],
  },
  { label: "Notizie", href: "/notizie" },
  { label: "Iniziative", href: "/iniziative" },
  { label: "Contattaci", href: "/contatti" },
] as const;

// --- STATISTICHE (contatori animati) ---
export const STATS = [
  { value: 500, suffix: "+", label: "Famiglie supportate" },
  { value: 50, suffix: "+", label: "Volontari attivi" },
  { value: 3, suffix: "", label: "Reparti ospedalieri" },
  { value: 1000, suffix: "+", label: "Ore di assistenza" },
] as const;

// --- SERVIZI / AZIONI ---
export const ACTIONS = [
  {
    title: "Sostieni la causa",
    description: "Ogni donazione è un battito in più per chi ne ha bisogno",
    href: "/dona",
    icon: "Heart",
  },
  {
    title: "Chiedi aiuto",
    description: "Siamo qui per ascoltarti e supportarti nel tuo percorso",
    href: "/contatti",
    icon: "HandHeart",
  },
  {
    title: "Diventa volontario",
    description: "Unisciti alla nostra rete di persone straordinarie",
    href: "/iscriviti",
    icon: "Users",
  },
] as const;

// --- IMPORTI DONAZIONE PREDEFINITI ---
export const DONATION_AMOUNTS = [10, 25, 50, 100, 250] as const;

// --- METODI DI PAGAMENTO ---
export const PAYMENT_METHODS = [
  { id: "carta", label: "Carta di credito" },
  { id: "bonifico", label: "Bonifico" },
] as const;

// --- NOTIZIE (dati statici placeholder) ---
export const NEWS_ITEMS = [
  {
    id: "1",
    title:
      "Il futuro è mini: il dott. Guido Oppido e la rivoluzione della cardiochirurgia per i più piccoli",
    excerpt:
      "Una nuova era nella cardiochirurgia pediatrica con tecniche mini-invasive rivoluzionarie.",
    date: "12/04/2025",
    category: "Congressi e aggiornamenti",
    author: "Giuseppe Cirillo",
    slug: "futuro-mini-cardiochirurgia",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80",
    readTime: "5 min",
  },
  {
    id: "2",
    title:
      "Tecnologia e nuove cure per aiutare chi ha problemi al cuore e ai polmoni",
    excerpt:
      "Le più recenti innovazioni tecnologiche al servizio della cardiologia e pneumologia.",
    date: "12/04/2025",
    category: "Congressi e aggiornamenti",
    author: "Giuseppe Cirillo",
    slug: "tecnologia-nuove-cure",
    image: "https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=800&q=80",
    readTime: "4 min",
  },
  {
    id: "3",
    title:
      "Festa di Natale 2024: un'ondata di gioia al Monaldi con Battiti!",
    excerpt:
      "Non possiamo fare grandi cose, solo piccole cose con grande amore.",
    date: "22/12/2024",
    category: "Eventi",
    author: "Giuseppe Cirillo",
    slug: "festa-natale-2024",
    image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80",
    readTime: "3 min",
  },
] as const;
