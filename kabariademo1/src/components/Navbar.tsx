import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  Globe,
  Home,
  LayoutGrid,
  LogOut,
  Menu,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { DemoUser, Language, PageId } from '../types';
import { KabariaLogo } from './KabariaArt';

interface NavbarProps {
  currentPage: PageId;
  navigate: (page: PageId) => void;
  goBack: () => void;
  canGoBack: boolean;
  language: Language;
  toggleLanguage: () => void;
  user: DemoUser | null;
  onLogout: () => void;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  navigate,
  goBack,
  canGoBack,
  language,
  toggleLanguage,
  user,
  onLogout,
  savedCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthPage =
    currentPage === 'login' ||
    currentPage === 'signup' ||
    currentPage === 'forgot-password' ||
    currentPage === 'email-sent';

  const navLinks: { id: PageId; label: string; labelId: string; icon: React.ReactNode; badge?: number }[] = [
    {
      id: 'home',
      label: 'Studio',
      labelId: 'Beranda',
      icon: <Home className="w-4 h-4" />,
    },
    {
      id: 'categories',
      label: 'Categories',
      labelId: 'Kategori',
      icon: <LayoutGrid className="w-4 h-4" />,
    },
    {
      id: 'creations',
      label: 'My Creations',
      labelId: 'Karya Saya',
      icon: <Bookmark className="w-4 h-4" />,
      badge: savedCount,
    },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#FFFDFB]/88 border-b border-[#F2E2EA] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Back button (when deep in flow) + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          {canGoBack && currentPage !== 'home' && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={goBack}
              aria-label="Go back"
              className="w-9 h-9 rounded-full bg-[#FDE588] text-[#64133D] flex items-center justify-center shadow-xs hover:bg-[#fcd956] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            </motion.button>
          )}
          <KabariaLogo onClick={() => navigate('home')} />
        </div>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#FDF4F7] p-1.5 rounded-full border border-[#F3DFE8]">
          {navLinks.map((item) => {
            const isActive =
              currentPage === item.id ||
              (item.id === 'categories' &&
                ['detail', 'customize', 'preview', 'confirmation', 'guest'].includes(currentPage));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                  isActive ? 'text-white' : 'text-[#64133D]/80 hover:text-[#64133D]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="kabariaNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#64133D] shadow-sm"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.icon}
                  <span>{language === 'en' ? item.label : item.labelId}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                        isActive
                          ? 'bg-[#FDE588] text-[#64133D]'
                          : 'bg-[#64133D]/10 text-[#64133D]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Right: Language Globe + Auth CTA / User Pill */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Globe Language Toggle (from Figma Halaman 1 & 2) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleLanguage}
            title={language === 'en' ? 'Switch to Bahasa Indonesia' : 'Ganti ke English'}
            className="h-9 px-3 rounded-full bg-[#FDF4F7] hover:bg-[#F9E6EE] border border-[#EFD7E2] text-[#64133D] flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="uppercase">{language}</span>
          </motion.button>

          {!isAuthPage && (
            <div className="hidden sm:flex items-center gap-2">
              {user ? (
                <div className="flex items-center gap-1.5 pl-1.5 pr-2 py-1 rounded-full bg-[#FDF4F7] border border-[#EFD7E2]">
                  <div className="w-7 h-7 rounded-full bg-[#64133D] text-[#FDE588] text-xs font-bold flex items-center justify-center">
                    {user.avatarInitials}
                  </div>
                  <span className="text-xs font-bold text-[#64133D] max-w-[95px] truncate">
                    {user.username}
                  </span>
                  <button
                    type="button"
                    onClick={onLogout}
                    title={language === 'en' ? 'Sign out' : 'Keluar'}
                    className="p-1 rounded-full text-[#64133D]/60 hover:text-[#64133D] hover:bg-white transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => navigate('login')}
                    className="px-4 py-2 rounded-full text-sm font-bold text-[#64133D] hover:bg-[#FDF4F7] transition-colors cursor-pointer"
                  >
                    {language === 'en' ? 'Login' : 'Masuk'}
                  </button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('signup')}
                    className="btn-shimmer px-4 py-2 rounded-full text-sm font-bold bg-[#64133D] text-[#FDE588] shadow-sm hover:bg-[#4D0C2D] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{language === 'en' ? 'Sign Up' : 'Daftar'}</span>
                  </motion.button>
                </>
              )}
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full bg-[#FDF4F7] border border-[#EFD7E2] text-[#64133D] flex items-center justify-center cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-[#F2E2EA] bg-[#FFFDFB]"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    navigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 rounded-2xl text-sm font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                    currentPage === item.id
                      ? 'bg-[#64133D] text-[#FDE588]'
                      : 'bg-[#FDF4F7] text-[#64133D]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {language === 'en' ? item.label : item.labelId}
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs bg-white/90 text-[#64133D] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}

              <div className="pt-2 border-t border-[#F2E2EA] flex gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 rounded-full bg-[#FDF4F7] text-[#64133D] font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <User className="w-4 h-4" />
                    <span>
                      {user.username} • {language === 'en' ? 'Sign out' : 'Keluar'}
                    </span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('login');
                        setMobileMenuOpen(false);
                      }}
                      className="flex-1 py-2.5 rounded-full bg-[#FDF4F7] text-[#64133D] font-bold text-sm"
                    >
                      {language === 'en' ? 'Login' : 'Masuk'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigate('signup');
                        setMobileMenuOpen(false);
                      }}
                      className="flex-1 py-2.5 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm"
                    >
                      {language === 'en' ? 'Sign Up' : 'Daftar'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
