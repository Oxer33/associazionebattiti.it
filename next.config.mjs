/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configurazione immagini per domini esterni (Unsplash, Pexels, etc.)
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'www.associazionebattiti.it' },
    ],
  },
};

export default nextConfig;
