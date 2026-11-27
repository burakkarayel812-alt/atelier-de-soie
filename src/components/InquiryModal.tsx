"use client";

import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, CheckCircle2 } from 'lucide-react';
import { LogoIcon } from './LogoIcon';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, productName }) => {
  const { language, t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    note: productName ? `Interested in: ${productName}` : '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-noir-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-silk-100 border border-gold-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-noir-400 hover:text-noir-900 transition-colors"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div className="text-center space-y-2 mb-6">
              <LogoIcon className="w-10 h-10 mx-auto" color="#C5A059" />
              <h3 className="font-serif text-xl sm:text-2xl text-noir-900 font-bold tracking-tight">
                {t.inquiry.title[language]}
              </h3>
              <p className="text-xs text-noir-700 leading-relaxed max-w-md mx-auto">
                {t.inquiry.subtitle[language]}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-noir-900 uppercase tracking-wider mb-1">
                  {t.inquiry.nameLabel[language]} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-silk-300 bg-white text-noir-900 text-sm focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                  placeholder="Paris Jean-Luc"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-noir-900 uppercase tracking-wider mb-1">
                    {t.inquiry.emailLabel[language]} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-silk-300 bg-white text-noir-900 text-sm focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    placeholder="jeanluc@paris.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-noir-900 uppercase tracking-wider mb-1">
                    {t.inquiry.phoneLabel[language]}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-silk-300 bg-white text-noir-900 text-sm focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    placeholder="+33 6 12 34 56 78"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-noir-900 uppercase tracking-wider mb-1">
                  {t.inquiry.noteLabel[language]}
                </label>
                <textarea
                  rows={3}
                  value={formData.note}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-silk-300 bg-white text-noir-900 text-sm focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-noir-900 text-gold-400 font-medium text-sm tracking-widest uppercase hover:bg-gold-500 hover:text-noir-950 transition-all shadow-lg mt-2"
              >
                {t.inquiry.submit[language]}
              </button>
            </form>
          </div>
        ) : (
          <div className="py-12 text-center space-y-4 animate-fade-in">
            <CheckCircle2 size={48} className="mx-auto text-gold-500" />
            <h4 className="font-serif text-2xl text-noir-900 font-bold">
              Merci Beaucoup!
            </h4>
            <p className="text-sm text-noir-700 max-w-sm mx-auto leading-relaxed">
              {t.inquiry.successMsg[language]}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-gold-500 text-noir-950 font-semibold text-xs uppercase tracking-wider hover:bg-gold-600 transition-colors"
            >
              Fermer / Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
