"use client";

import React from 'react';
import Link from 'next/link';
import { LogoIcon } from './LogoIcon';
import { useLanguage } from '../context/LanguageContext';
import { Instagram, MapPin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-noir-950 text-silk-200 pt-16 pb-12 border-t border-noir-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <LogoIcon className="w-12 h-12" color="#C5A059" />
              <div>
                <span className="font-serif text-xl tracking-[0.2em] uppercase font-bold text-silk-50 block">
                  Atelier de Soie
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-500 font-sans block">
                  PARIS • 1978
                </span>
              </div>
            </div>
            <p className="text-noir-400 text-sm max-w-md leading-relaxed">
              {t.footer.tagline[language]}
            </p>
            <div className="flex items-center gap-2 text-xs text-gold-400">
              <MapPin size={14} />
              <span>{t.footer.address[language]}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest uppercase text-gold-500 font-semibold">
              Atelier
            </h4>
            <ul className="space-y-2.5 text-xs text-noir-400">
              <li>
                <Link href="/#collection" className="hover:text-silk-50 transition-colors">
                  {t.nav.collection[language]}
                </Link>
              </li>
              <li>
                <Link href="/#heritage" className="hover:text-silk-50 transition-colors">
                  {t.nav.heritage[language]}
                </Link>
              </li>
              <li>
                <Link href="/#audience" className="hover:text-silk-50 transition-colors">
                  {t.nav.audience[language]}
                </Link>
              </li>
              <li>
                <Link href="/#craftsmanship" className="hover:text-silk-50 transition-colors">
                  {t.nav.craftsmanship[language]}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Private Client Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest uppercase text-gold-500 font-semibold">
              Contact & Appointments
            </h4>
            <div className="space-y-3 text-xs text-noir-400">
              <p className="flex items-center gap-2">
                <Mail size={14} className="text-gold-500" />
                <span>concierge@atelierdesoie-paris.com</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="text-gold-500" />
                <span>+33 1 42 68 00 00</span>
              </p>
              <div className="pt-2">
                <a 
                  href="https://instagram.com/atelierdesoieworld" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-noir-900/90 border border-gold-500/30 text-xs font-medium text-gold-400 hover:bg-gold-500 hover:text-noir-950 hover:border-gold-500 transition-all group"
                >
                  <Instagram size={16} className="text-gold-500 group-hover:text-noir-950 transition-colors" />
                  <span className="font-semibold tracking-wider">@atelierdesoieworld</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-noir-900/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-noir-400 gap-4">
          <p>© {new Date().getFullYear()} Atelier de Soie Paris. {t.footer.rights[language]}</p>
          <div className="flex items-center space-x-6 text-[10px] tracking-widest uppercase">
            <span>Paris, France</span>
            <span>•</span>
            <span>Quiet Luxury & Timeless Leathercraft</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
