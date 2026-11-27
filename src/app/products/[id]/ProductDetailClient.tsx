"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '../../../data/products';
import { useLanguage } from '../../../context/LanguageContext';
import { Header } from '../../../components/Header';
import { Footer } from '../../../components/Footer';
import { CartDrawer, CartItem } from '../../../components/CartDrawer';
import { InquiryModal } from '../../../components/InquiryModal';
import { ScrollReveal } from '../../../components/ScrollReveal';
import { LogoIcon } from '../../../components/LogoIcon';
import { 
  ArrowLeft, 
  ShoppingBag, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  Feather, 
  Layers
} from 'lucide-react';

interface ProductDetailClientProps {
  id: string;
}

export default function ProductDetailClient({ id }: ProductDetailClientProps) {
  const product = PRODUCTS.find((p) => p.id === id);

  const { language } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-silk-100 flex items-center justify-center text-center p-8">
        <div className="space-y-4">
          <LogoIcon className="w-12 h-12 mx-auto" color="#C5A059" />
          <h2 className="font-serif text-2xl font-bold text-noir-900">Ürün Bulunamadı / Product Not Found</h2>
          <Link href="/" className="inline-block px-6 py-2.5 rounded-full bg-noir-900 text-gold-400 text-xs uppercase tracking-widest">
            Ana Sayfaya Dön / Return Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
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

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-silk-100 text-noir-900 selection:bg-gold-500 selection:text-noir-950">
      
      <Header 
        onOpenCart={() => setCartOpen(true)} 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)} 
      />

      {/* Breadcrumb / Back Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-noir-700 hover:text-gold-600 transition-colors"
        >
          <ArrowLeft size={16} />
          <span>Atelier Collection / {product.name[language]}</span>
        </Link>
      </div>

      {/* Main Product Showcase Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: 4-Photo Multi-Angle Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <ScrollReveal direction="right">
              
              {/* Active Image Spotlight */}
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white border border-silk-300 shadow-xl group">
                {product.images[activeImageIndex].endsWith('.mp4') ? (
                  <video
                    src={product.images[activeImageIndex]}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={product.images[activeImageIndex]}
                    alt={`${product.name[language]} view ${activeImageIndex + 1}`}
                    fill
                    priority
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                
                <div className="absolute top-4 left-4 bg-noir-900/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-gold-400 uppercase tracking-widest">
                  View {activeImageIndex + 1} / {product.images.length}
                </div>

                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-noir-900 border border-silk-300">
                  {product.capacity}
                </div>
              </div>

              {/* 5 Thumbnail Switchers */}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 pt-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-gold-500 ring-2 ring-gold-400/30 scale-105 shadow-md'
                        : 'border-silk-300 opacity-70 hover:opacity-100 hover:border-gold-400'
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
                        alt={`${product.name[language]} thumbnail ${idx + 1}`}
                        fill
                        className="object-cover"
                      />
                    )}
                  </button>
                ))}
              </div>

            </ScrollReveal>
          </div>

          {/* RIGHT: Product Specs & Ordering */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal direction="left">
              
              <div className="space-y-3 border-b border-silk-300 pb-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-serif font-bold">
                    Paris 1978 Edition
                  </span>
                  <span className="text-2xl font-serif font-bold text-noir-900">
                    {product.price}
                  </span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-noir-900">
                  {product.name[language]}
                </h1>

                <p className="text-xs sm:text-sm font-serif italic text-gold-600">
                  {product.subtitle[language]}
                </p>

                {product.vibe && (
                  <div className="inline-block px-3 py-1 rounded-md bg-gold-500/10 border border-gold-500/30 text-xs text-gold-700 font-serif">
                    {product.vibe}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-noir-700 leading-relaxed font-sans">
                {product.description[language]}
              </p>

              {/* Specifications Sheet Accordion / Grid */}
              <div className="space-y-4 pt-2">
                <h3 className="text-xs uppercase tracking-widest font-bold text-noir-900 border-b border-silk-300 pb-2">
                  Detaylar & Teknik Özellikler
                </h3>
                
                <div className="space-y-2">
                  <h4 className="text-[11px] uppercase tracking-wider text-gold-600 font-bold">
                    Materyal Yapısı:
                  </h4>
                  <ul className="space-y-1">
                    {product.materials[language].map((mat, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-noir-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h4 className="text-[11px] uppercase tracking-wider text-gold-600 font-bold">
                    Tasarım & Donanım Özellikleri:
                  </h4>
                  <ul className="space-y-1.5">
                    {product.features[language].map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-noir-800">
                        <CheckCircle2 size={14} className="text-gold-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {product.straps && (
                  <div className="space-y-2 pt-2">
                    <h4 className="text-[11px] uppercase tracking-wider text-gold-600 font-bold">
                      Askı Seçenekleri:
                    </h4>
                    <ul className="space-y-1">
                      {product.straps[language].map((strap, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-noir-800">
                          <Layers size={14} className="text-gold-500" />
                          <span>{strap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 bg-silk-200/60 p-3.5 rounded-xl border border-silk-300 text-xs text-noir-700 space-y-1">
                  <span className="font-bold text-noir-900 block uppercase tracking-wider">Kullanım Alanı:</span>
                  <p>{product.usage[language]}</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 px-6 rounded-xl bg-noir-900 text-gold-400 font-bold text-xs uppercase tracking-[0.2em] hover:bg-gold-500 hover:text-noir-950 transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  <ShoppingBag size={18} />
                  <span>Çantaya Ekle • {product.price}</span>
                </button>

                <button
                  onClick={() => setInquiryOpen(true)}
                  className="w-full py-3.5 px-6 rounded-xl bg-white border border-gold-500/50 text-noir-900 font-semibold text-xs uppercase tracking-widest hover:bg-silk-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles size={16} className="text-gold-500" />
                  <span>Paris Atölye Özel Randevu / Inquiry</span>
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 pt-6 border-t border-silk-300 text-center">
                <div className="space-y-1">
                  <ShieldCheck size={20} className="mx-auto text-gold-600" />
                  <span className="block text-[10px] text-noir-600 font-semibold">100% Hakiki Deri</span>
                </div>
                <div className="space-y-1">
                  <Feather size={20} className="mx-auto text-gold-600" />
                  <span className="block text-[10px] text-noir-600 font-semibold">Paris El İşçiliği</span>
                </div>
                <div className="space-y-1">
                  <Award size={20} className="mx-auto text-gold-600" />
                  <span className="block text-[10px] text-noir-600 font-semibold">Sınırlı Üretim</span>
                </div>
              </div>

            </ScrollReveal>
          </div>

        </div>

        {/* RELATED PRODUCTS SHOWCASE */}
        <div className="pt-16 border-t border-silk-300 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-bold text-noir-900">
              Diğer Koleksiyon Parçaları
            </h2>
            <Link href="/#collection" className="text-xs font-semibold uppercase tracking-wider text-gold-600 hover:underline">
              Tümünü Gör →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((relProd) => (
              <div key={relProd.id} className="bg-white border border-silk-300 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all group">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-silk-200 mb-4">
                  <Image
                    src={relProd.images[0]}
                    alt={relProd.name[language]}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2 left-2 bg-noir-900/80 text-gold-400 text-[10px] px-2.5 py-0.5 rounded-full uppercase font-bold">
                    {relProd.capacity}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <h3 className="font-serif font-bold text-noir-900 group-hover:text-gold-600 transition-colors">
                      {relProd.name[language]}
                    </h3>
                    <span className="text-xs font-bold text-gold-600">{relProd.price}</span>
                  </div>
                  <p className="text-xs text-noir-600 line-clamp-2">
                    {relProd.subtitle[language]}
                  </p>
                  <Link
                    href={`/products/${relProd.id}`}
                    className="block text-center w-full py-2.5 rounded-lg bg-silk-100 hover:bg-noir-900 hover:text-gold-400 text-noir-900 font-bold text-xs uppercase tracking-wider transition-colors mt-3"
                  >
                    Detaylı İncele
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>

      <Footer />

      {/* Cart & Inquiry Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenInquiry={() => setInquiryOpen(true)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
        productName={product.name[language]}
      />

    </div>
  );
}
