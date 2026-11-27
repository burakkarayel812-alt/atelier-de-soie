"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '../context/LanguageContext';
import { Product } from '../data/products';
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onOpenInquiry: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOpenInquiry,
}) => {
  const { language, t } = useLanguage();

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => {
    const numericPrice = parseFloat(item.product.price.replace(/[^0-9.]/g, '')) || 0;
    return sum + numericPrice * item.quantity;
  }, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-noir-950/70 backdrop-blur-sm transition-opacity animate-fade-in" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-silk-100 border-l border-gold-500/30 text-noir-900 shadow-2xl flex flex-col justify-between animate-slide-up">
          
          {/* Header */}
          <div className="p-6 border-b border-silk-300 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-gold-500" />
              <h3 className="font-serif text-lg font-bold tracking-tight text-noir-900">
                {t.cart.title[language]}
              </h3>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-noir-400 hover:text-noir-900 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag size={48} className="mx-auto text-silk-400 opacity-60" />
                <p className="text-sm text-noir-700 font-medium">
                  {t.cart.empty[language]}
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-full bg-noir-900 text-gold-400 text-xs uppercase tracking-widest hover:bg-gold-500 hover:text-noir-950 transition-colors"
                >
                  {t.hero.ctaPrimary[language]}
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div 
                  key={item.product.id}
                  className="flex gap-4 p-4 rounded-xl bg-white border border-silk-300/80 shadow-sm relative group"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-silk-200 flex-shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name[language]}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link 
                          href={`/products/${item.product.id}`}
                          onClick={onClose}
                          className="font-serif text-sm font-bold text-noir-900 hover:text-gold-600 transition-colors"
                        >
                          {item.product.name[language]}
                        </Link>
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-noir-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <span className="text-xs text-gold-600 font-semibold block mt-0.5">
                        {item.product.price}
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-silk-200">
                      <div className="flex items-center border border-silk-300 rounded-md bg-silk-50">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, -1)}
                          className="px-2.5 py-0.5 text-noir-600 hover:bg-silk-200 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="px-3 py-0.5 text-xs font-semibold text-noir-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, 1)}
                          className="px-2.5 py-0.5 text-noir-600 hover:bg-silk-200 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-xs font-bold text-noir-900">
                        €{(parseFloat(item.product.price.replace(/[^0-9.]/g, '')) * item.quantity).toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary */}
          {items.length > 0 && (
            <div className="p-6 border-t border-silk-300 bg-white space-y-4 shadow-lg">
              <div className="flex justify-between items-center text-sm font-bold text-noir-900">
                <span>{t.cart.subtotal[language]}</span>
                <span className="text-lg font-serif text-gold-600">€{total.toFixed(0)}</span>
              </div>
              
              <p className="text-[11px] text-noir-700 italic">
                {t.cart.shippingNote[language]}
              </p>

              <button
                onClick={() => {
                  onClose();
                  onOpenInquiry();
                }}
                className="w-full py-3.5 px-6 rounded-xl bg-noir-900 text-gold-400 font-medium text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-gold-500 hover:text-noir-950 transition-all shadow-xl"
              >
                <span>{t.cart.checkout[language]}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
