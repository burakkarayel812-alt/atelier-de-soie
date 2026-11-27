"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { PRODUCTS, Product } from '../data/products';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ScrollReveal } from '../components/ScrollReveal';
import { LogoIcon } from '../components/LogoIcon';
import { CartDrawer, CartItem } from '../components/CartDrawer';
import { InquiryModal } from '../components/InquiryModal';
import { 
  ArrowRight, 
  Sparkles, 
  Briefcase, 
  Feather, 
  CheckCircle2
} from 'lucide-react';

export default function HomePage() {
  const { language, t } = useLanguage();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedProductForInquiry, setSelectedProductForInquiry] = useState<string | undefined>(undefined);
  const [activeImages, setActiveImages] = useState<Record<string, number>>({});

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems(prev =>
      prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const openInquiryForProduct = (name?: string) => {
    setSelectedProductForInquiry(name);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen bg-silk-100 text-noir-900 selection:bg-gold-500 selection:text-noir-950">
      
      {/* Navigation Header */}
      <Header 
        onOpenCart={() => setCartOpen(true)} 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)} 
      />

      {/* SECTION 1: HERO (Silk White / Gold Accent Background) */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-12 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-silk-100 via-white to-silk-200/50 overflow-hidden">
        
        {/* Subtle Decorative Background Ring */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -left-40 w-96 h-96 bg-olive-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
          
          <ScrollReveal direction="down">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/90 border border-gold-500/30 shadow-md">
              <LogoIcon className="w-5 h-5" color="#C5A059" />
              <span className="text-xs font-serif tracking-[0.3em] uppercase text-gold-600 font-semibold">
                {t.hero.tagline[language]}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-noir-900 tracking-tight leading-[1.1]">
              {t.hero.title[language]}
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-base sm:text-xl text-noir-700 max-w-2xl mx-auto font-sans leading-relaxed">
              {t.hero.subtitle[language]}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="#collection"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-noir-900 text-gold-400 font-medium text-xs tracking-[0.2em] uppercase hover:bg-gold-500 hover:text-noir-950 transition-all shadow-xl flex items-center justify-center gap-3 group"
              >
                <span>{t.hero.ctaPrimary[language]}</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                href="#heritage"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white border border-noir-900/20 text-noir-900 font-medium text-xs tracking-[0.2em] uppercase hover:border-gold-500 hover:text-gold-600 transition-all shadow-sm"
              >
                {t.hero.ctaSecondary[language]}
              </Link>
            </div>
          </ScrollReveal>

          {/* Quick Highlight Stats */}
          <ScrollReveal delay={0.4} className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-silk-300/60">
            {t.hero.stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-gold-600">{stat.value}</span>
                <span className="block text-[11px] uppercase tracking-wider text-noir-700 mt-1">{stat.label[language]}</span>
              </div>
            ))}
          </ScrollReveal>

        </div>
      </section>

      {/* SECTION 2: BRAND HERITAGE (Deep Olive Green Background #2A3A2C) */}
      <section id="heritage" className="py-24 px-4 sm:px-6 lg:px-8 bg-olive-700 text-silk-100 relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Heritage Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal direction="right">
              <span className="inline-block text-xs font-serif tracking-[0.3em] uppercase text-gold-400 border border-gold-500/40 px-4 py-1.5 rounded-full bg-olive-800/80">
                {t.history.badge[language]}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                {t.history.title[language]}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="space-y-4 text-sm sm:text-base text-silk-200/90 leading-relaxed font-sans">
              <p>{t.history.p1[language]}</p>
              <p>{t.history.p2[language]}</p>
              <p>{t.history.p3[language]}</p>
              <p className="text-gold-300 font-serif italic text-base sm:text-lg border-l-2 border-gold-500 pl-4 py-1">
                "{t.history.p4[language]}"
              </p>
            </ScrollReveal>
          </div>

          {/* Heritage Timeline Showcase Card */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={0.2}>
              <div className="bg-olive-800/90 border border-gold-500/30 rounded-3xl p-8 shadow-2xl space-y-8 backdrop-blur-md">
                
                <div className="flex items-center gap-3 border-b border-gold-500/20 pb-4">
                  <LogoIcon className="w-8 h-8" color="#D4AF37" />
                  <div>
                    <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider">
                      Atelier Timeline
                    </h4>
                    <span className="text-[10px] text-gold-400 tracking-widest uppercase">
                      Rue Saint-Honoré, Paris
                    </span>
                  </div>
                </div>

                <div className="space-y-6 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-gold-500/40">
                  {t.history.timeline.map((item, idx) => (
                    <div key={idx} className="relative pl-8 flex items-start gap-4 group">
                      <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-gold-500 ring-4 ring-olive-800 group-hover:scale-125 transition-transform" />
                      <div>
                        <span className="font-serif text-lg font-bold text-gold-400 block">
                          {item.year}
                        </span>
                        <p className="text-xs text-silk-200 mt-0.5">
                          {item.text[language]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => openInquiryForProduct("Atelier Heritage Inquiry")}
                  className="w-full py-3 rounded-xl bg-gold-500 text-noir-950 font-bold text-xs uppercase tracking-widest hover:bg-gold-400 transition-colors shadow-lg"
                >
                  {t.nav.contact[language]}
                </button>

              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* SECTION 3: SIGNATURE PRODUCTS SHOWCASE (Deep Noir Black Background #0D0E0E) */}
      <section id="collection" className="py-24 px-4 sm:px-6 lg:px-8 bg-noir-900 text-silk-100 relative">
        
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <ScrollReveal direction="down">
              <span className="text-xs font-serif tracking-[0.3em] uppercase text-gold-400 border border-gold-500/30 px-4 py-1.5 rounded-full bg-noir-800">
                {t.productsSection.badge[language]}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {t.productsSection.title[language]}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-noir-400 text-sm sm:text-base">
                {t.productsSection.subtitle[language]}
              </p>
            </ScrollReveal>
          </div>

          {/* Distinct Product Spotlights (Separate Photos, No Collage) */}
          <div className="space-y-24">
            {PRODUCTS.map((product, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={product.id}
                  className="bg-noir-950 border border-noir-800 rounded-3xl p-6 sm:p-10 shadow-2xl transition-all duration-500 hover:border-gold-500/40"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                    
                    {/* Main High-Impact Product Image */}
                    <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                      <ScrollReveal direction={isEven ? 'right' : 'left'}>
                        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-noir-900 border border-gold-500/20 group">
                          {product.images[activeImages[product.id] ?? 0].endsWith('.mp4') ? (
                            <video
                              key={activeImages[product.id] ?? 0}
                              src={product.images[activeImages[product.id] ?? 0]}
                              autoPlay
                              loop
                              muted
                              playsInline
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Image
                              key={activeImages[product.id] ?? 0}
                              src={product.images[activeImages[product.id] ?? 0]}
                              alt={product.name[language]}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          )}
                          <div className="absolute top-4 left-4 bg-noir-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-gold-500/30 text-[10px] uppercase font-bold text-gold-400 tracking-widest">
                            {product.capacity} Volume
                          </div>

                          {product.vibe && (
                            <div className="absolute bottom-4 left-4 right-4 bg-noir-950/90 backdrop-blur-md p-3 rounded-xl border border-gold-500/30 text-xs text-gold-300 font-serif italic text-center">
                              {product.vibe}
                            </div>
                          )}
                        </div>

                        {/* Thumbnail Row Below Main Image */}
                        <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 mt-4">
                          {product.images.map((img, i) => {
                            const isActive = (activeImages[product.id] ?? 0) === i;
                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() => setActiveImages(prev => ({ ...prev, [product.id]: i }))}
                                aria-label={`${product.name[language]} view ${i + 1}`}
                                className={`relative aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer ${
                                  isActive
                                    ? 'border-gold-500 ring-2 ring-gold-400/40 scale-105'
                                    : 'border-noir-800 bg-noir-900 opacity-70 hover:opacity-100 hover:border-gold-400'
                                }`}
                              >
                                {img.endsWith('.mp4') ? (
                                  <video
                                    src={img}
                                    muted
                                    playsInline
                                    preload="metadata"
                                    className="w-full h-full object-cover pointer-events-none"
                                  />
                                ) : (
                                  <Image
                                    src={img}
                                    alt={`${product.name[language]} view ${i + 1}`}
                                    fill
                                    className="object-cover"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </ScrollReveal>
                    </div>

                    {/* Product Details & Specifications */}
                    <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                      <ScrollReveal direction={isEven ? 'left' : 'right'} delay={0.1}>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold">
                            Product N°0{index + 1}
                          </span>
                          <span className="font-serif text-2xl font-bold text-white">
                            {product.price}
                          </span>
                        </div>

                        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                          {product.name[language]}
                        </h3>

                        <p className="text-gold-400 text-xs sm:text-sm font-serif italic border-l-2 border-gold-500 pl-3">
                          {product.subtitle[language]}
                        </p>

                        <p className="text-noir-300 text-xs sm:text-sm leading-relaxed font-sans">
                          {product.description[language]}
                        </p>

                        {/* Specs & Features List */}
                        <div className="space-y-2 pt-2">
                          <h4 className="text-xs uppercase tracking-widest font-bold text-gold-500">
                            Özellikler & Detaylar
                          </h4>
                          <ul className="space-y-2">
                            {product.features[language].map((feat, fIdx) => (
                              <li key={fIdx} className="flex items-start gap-2 text-xs text-noir-300">
                                <CheckCircle2 size={14} className="text-gold-500 shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Actions: Direct Detail Page Link & Quick Add */}
                        <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                          <Link
                            href={`/products/${product.id}`}
                            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gold-500 text-noir-950 font-bold text-xs uppercase tracking-widest hover:bg-gold-400 transition-all flex items-center justify-center gap-2 shadow-lg"
                          >
                            <span>{t.productsSection.viewDetail[language]}</span>
                          </Link>

                          <button
                            onClick={() => handleAddToCart(product)}
                            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-noir-800 text-silk-100 font-medium text-xs uppercase tracking-widest border border-gold-500/40 hover:bg-gold-500 hover:text-noir-950 transition-all"
                          >
                            Çantaya Ekle / Add
                          </button>
                        </div>

                      </ScrollReveal>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 4: TARGET AUDIENCE & PHILOSOPHY (Silk White Background) */}
      <section id="audience" className="py-24 px-4 sm:px-6 lg:px-8 bg-silk-100 text-noir-900 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <ScrollReveal direction="down">
              <span className="text-xs font-serif tracking-[0.3em] uppercase text-gold-600 border border-gold-500/40 px-4 py-1.5 rounded-full bg-white shadow-sm">
                {t.audience.badge[language]}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-noir-900 tracking-tight">
                {t.audience.title[language]}
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-noir-700 text-sm sm:text-base leading-relaxed">
                {t.audience.description[language]}
              </p>
            </ScrollReveal>
          </div>

          {/* 3 Audience Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.audience.pillars.map((pillar, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.15}>
                <div className="bg-white border border-silk-300 rounded-2xl p-8 space-y-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <div className="w-12 h-12 rounded-full bg-silk-200 flex items-center justify-center text-gold-600 group-hover:bg-gold-500 group-hover:text-noir-950 transition-colors">
                    {idx === 0 && <Briefcase size={22} />}
                    {idx === 1 && <Feather size={22} />}
                    {idx === 2 && <Sparkles size={22} />}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-noir-900">
                    {pillar.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-noir-700 leading-relaxed font-sans">
                    {pillar.desc[language]}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: CRAFTSMANSHIP & MATERIALS (Deep Olive Background #2A3A2C) */}
      <section id="craftsmanship" className="py-24 px-4 sm:px-6 lg:px-8 bg-olive-700 text-silk-100 relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <ScrollReveal direction="down">
              <span className="text-xs font-serif tracking-[0.3em] uppercase text-gold-400 border border-gold-500/30 px-4 py-1.5 rounded-full bg-olive-800">
                {t.craftsmanship.badge[language]}
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {t.craftsmanship.title[language]}
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.craftsmanship.items.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.15}>
                <div className="bg-olive-800/80 border border-gold-500/20 rounded-2xl p-8 space-y-4 backdrop-blur-md hover:border-gold-500/50 transition-all">
                  <div className="w-10 h-10 rounded-full bg-olive-900 flex items-center justify-center text-gold-400 font-serif font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {item.title[language]}
                  </h3>
                  <p className="text-xs sm:text-sm text-silk-200/90 leading-relaxed">
                    {item.desc[language]}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Cart & Inquiry Modals */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenInquiry={() => openInquiryForProduct("Cart Checkout")}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        productName={selectedProductForInquiry}
      />

    </div>
  );
}
