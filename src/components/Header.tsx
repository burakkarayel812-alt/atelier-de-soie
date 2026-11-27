"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { LogoIcon } from './LogoIcon';
import { ShoppingBag, Globe, Menu, X } from 'lucide-react';
import { Language } from '../data/translations';

interface HeaderProps {
  onOpenCart?: () => void;
  cartCount?: number;
}

export const Header: React.FC<HeaderProps> = ({ onOpenCart, cartCount = 0 }) => {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [darkHeader, setDarkHeader] = useState(false);

  // Sayfa bölümüne göre header teması: koyu bölümlerde (heritage, collection,
  // craftsmanship, footer) koyu header, açık bölümlerde açık header.
  useEffect(() => {
    const sectionIds = ['heritage', 'collection', 'audience', 'craftsmanship'];
    const darkIds = new Set(['heritage', 'collection', 'craftsmanship']);
    const HEADER_BOTTOM = 120; // header yüksekliği (h-28) + küçük pay
    let ticking = false;

    const updateTheme = () => {
      ticking = false;
      let current: string | null = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= HEADER_BOTTOM) {
          current = id;
        }
      }
      const footer = document.querySelector('footer');
      if (footer && footer.getBoundingClientRect().top <= HEADER_BOTTOM) {
        current = 'footer';
      }
      setDarkHeader(current !== null && (current === 'footer' || darkIds.has(current)));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateTheme);
      }
    };

    updateTheme();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const navLinkClass = darkHeader
    ? 'text-silk-200 hover:text-gold-400'
    : 'text-noir-800 hover:text-gold-600';

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'tr', label: 'Türkçe', flag: 'TR' },
    { code: 'en', label: 'English', flag: 'EN' },
    { code: 'fr', label: 'Français', flag: 'FR' },
  ];

  return (
    <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-all duration-500 ${
      darkHeader ? 'bg-noir-900/95 border-gold-500/20' : 'bg-silk-100/95 border-silk-300/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-28 flex items-center justify-between">
        
        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 transition-colors ${darkHeader ? 'text-silk-100 hover:text-gold-400' : 'text-noir-900 hover:text-gold-500'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Top-Left Pure Frameless Brand Logo */}
        <Link href="/" className="flex items-center group py-1" aria-label="Atelier de Soie Home">
          <LogoIcon className="w-[120px] h-20 sm:w-36 sm:h-24 shrink-0" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            href="/#collection" 
            className={`text-xs uppercase tracking-widest font-semibold transition-colors ${navLinkClass}`}
          >
            {t.nav.collection[language]}
          </Link>
          <Link 
            href="/#heritage" 
            className={`text-xs uppercase tracking-widest font-semibold transition-colors ${navLinkClass}`}
          >
            {t.nav.heritage[language]}
          </Link>
          <Link 
            href="/#audience" 
            className={`text-xs uppercase tracking-widest font-semibold transition-colors ${navLinkClass}`}
          >
            {t.nav.audience[language]}
          </Link>
          <Link 
            href="/#craftsmanship" 
            className={`text-xs uppercase tracking-widest font-semibold transition-colors ${navLinkClass}`}
          >
            {t.nav.craftsmanship[language]}
          </Link>
        </nav>

        {/* Actions: Language Switcher & Shopping Bag */}
        <div className="flex items-center gap-4 sm:gap-6">
          
          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all shadow-sm ${
                darkHeader
                  ? 'border-gold-500/40 bg-noir-800 text-silk-100 hover:border-gold-400'
                  : 'border-silk-400/60 bg-white/80 text-noir-800 hover:border-gold-500'
              }`}
            >
              <Globe size={14} className="text-gold-500" />
              <span className="uppercase tracking-wider">{language}</span>
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-white rounded-lg shadow-xl border border-silk-200 py-1 z-50 animate-fade-in">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLanguage(item.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs flex items-center justify-between hover:bg-silk-100 transition-colors ${
                      language === item.code ? 'font-bold text-gold-600 bg-silk-50' : 'text-noir-700'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-noir-400">{item.flag}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Cart / Shopping Bag Button */}
          <button
            onClick={onOpenCart}
            className={`relative p-2.5 rounded-full transition-all shadow-md ${
              darkHeader
                ? 'bg-gold-500 text-noir-900 hover:bg-gold-400'
                : 'bg-noir-900 text-silk-100 hover:bg-gold-500 hover:text-noir-900'
            }`}
            aria-label="Shopping bag"
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold-500 text-noir-900 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`md:hidden border-b px-6 py-6 space-y-4 animate-fade-in transition-colors duration-500 ${
          darkHeader ? 'bg-noir-900 border-gold-500/20' : 'bg-silk-100 border-silk-300'
        }`}>
          <Link 
            href="/#collection" 
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm uppercase tracking-widest font-medium py-2 border-b transition-colors ${
              darkHeader ? 'text-silk-100 border-gold-500/20' : 'text-noir-900 border-silk-200'
            }`}
          >
            {t.nav.collection[language]}
          </Link>
          <Link 
            href="/#heritage" 
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm uppercase tracking-widest font-medium py-2 border-b transition-colors ${
              darkHeader ? 'text-silk-100 border-gold-500/20' : 'text-noir-900 border-silk-200'
            }`}
          >
            {t.nav.heritage[language]}
          </Link>
          <Link 
            href="/#audience" 
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm uppercase tracking-widest font-medium py-2 border-b transition-colors ${
              darkHeader ? 'text-silk-100 border-gold-500/20' : 'text-noir-900 border-silk-200'
            }`}
          >
            {t.nav.audience[language]}
          </Link>
          <Link 
            href="/#craftsmanship" 
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm uppercase tracking-widest font-medium py-2 border-b transition-colors ${
              darkHeader ? 'text-silk-100 border-gold-500/20' : 'text-noir-900 border-silk-200'
            }`}
          >
            {t.nav.craftsmanship[language]}
          </Link>
        </div>
      )}
    </header>
  );
};
