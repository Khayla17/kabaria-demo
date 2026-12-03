import React from 'react';
import { Language, PageId } from '../types';
import { KabariaLogo } from './KabariaArt';

interface FooterProps {
  language: Language;
  navigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, navigate }) => {
  const pills: { id: PageId; label: string }[] = [
    { id: 'home', label: language === 'en' ? 'Studio' : 'Beranda' },
    { id: 'categories', label: language === 'en' ? 'Categories' : 'Kategori' },
    { id: 'creations', label: language === 'en' ? 'My Creations' : 'Karya Saya' },
    { id: 'guest', label: language === 'en' ? 'Envelope Demo' : 'Demo Amplop' },
    { id: 'login', label: 'Login' },
    { id: 'signup', label: 'Sign Up' },
  ];

  return (
    <footer className="mt-10 relative">
      {/* Scalloped decorative edge from Figma Halaman 1 */}
      <div className="h-6 w-full kabaria-scallop-top opacity-95" />

      <div className="bg-[#64133D] text-white py-9 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <KabariaLogo inverted size="sm" onClick={() => navigate('home')} />
            <p className="text-xs text-white/75 text-center md:text-left">
              Kabaria! Creative Studio • Made personal, made memorable
            </p>
          </div>

          {/* Quick Nav Pills inspired by Figma Halaman 2 footer */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {pills.map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => navigate(pill.id)}
                className="px-3.5 py-1.5 rounded-full bg-[#FDE588] hover:bg-white text-[#4D0C2D] text-xs font-bold transition-colors cursor-pointer"
              >
                {pill.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#FDE588]/90 font-medium">
            © 2026 Kabaria! All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
