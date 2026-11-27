import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '../context/LanguageContext';

export const metadata: Metadata = {
  title: 'Atelier de Soie — Paris, 1978 | Quiet Luxury & Timeless Leathercraft',
  description: 'Atelier de Soie is a Parisian luxury minimalist brand founded in 1978. Discover refined leather goods, 4L/2L handbags, and old money elegance.',
  keywords: ['Atelier de Soie', 'Paris 1978', 'Luxury Bags', 'Quiet Luxury', 'Urban Olive', 'Le Flaneur', 'Old Money Bag', 'Minimal Leathercraft'],
  openGraph: {
    title: 'Atelier de Soie — Paris, 1978',
    description: 'Sadeliğin içindeki lüksü keşfedin. Timeless Parisian clothing and leather goods.',
    url: 'https://atelierdesoie-paris.com',
    siteName: 'Atelier de Soie',
    locale: 'tr_TR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className="antialiased bg-silk-100 text-noir-900 font-sans selection:bg-gold-500 selection:text-noir-950">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
