import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Film, Play, Send, Sparkles, X } from 'lucide-react';
import { CATEGORY_TEMPLATES } from '../data/studioData';
import { CategoryId, Language } from '../types';
import { GoldenRings, SparkleStar } from '../components/KabariaArt';

interface CategoriesPageProps {
  language: Language;
  onSelectCategory: (category: CategoryId, target: 'detail' | 'customize') => void;
}

export const CategoriesPage: React.FC<CategoriesPageProps> = ({
  language,
  onSelectCategory,
}) => {
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  const categories = (['birthday', 'wedding', 'graduation'] as CategoryId[]).filter(
    (c) => filter === 'all' || c === filter
  );

  return (
    <div className="relative overflow-hidden py-8 sm:py-12">
      <GoldenRings className="absolute -top-10 -right-12 w-72 h-52 opacity-45" stroke="#64133D" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header matching Figma Halaman 2 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF5D6] text-[#64133D] text-xs font-extrabold tracking-wide mb-3 border border-[#FDE588]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Kabaria! Collections</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#4D0C2D] leading-tight">
              {language === 'en'
                ? 'Digital Invitation Categories'
                : 'Kategori Undangan Digital'}
            </h1>
            <p className="text-sm sm:text-base text-[#6E4D5D] mt-1.5">
              {language === 'en'
                ? 'Choose a category and customize your design in minutes.'
                : 'Pilih kategori dan kustomisasi desain undangan Anda dalam hitungan menit.'}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="inline-flex flex-wrap gap-1.5 bg-[#FDF4F7] p-1.5 rounded-full border border-[#EFD7E2]">
            {(['all', 'birthday', 'wedding', 'graduation'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-[#64133D] text-[#FDE588] shadow-xs'
                    : 'text-[#64133D]/75 hover:text-[#64133D]'
                }`}
              >
                {tab === 'all'
                  ? language === 'en'
                    ? 'All Collections'
                    : 'Semua Koleksi'
                  : tab}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Category Cards Grid (from Figma Halaman 2) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
          {categories.map((catId, idx) => {
            const cat = CATEGORY_TEMPLATES[catId];
            return (
              <motion.article
                key={catId}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative bg-[#FFF9E2] border-[3px] border-[#FDE588] rounded-[30px] p-4 shadow-[0_18px_40px_-15px_rgba(100,19,61,0.18)] flex flex-col justify-between transition-shadow hover:shadow-[0_26px_55px_-14px_rgba(100,19,61,0.28)]"
              >
                {/* Floating Plum Pill Badge (exact Figma style) */}
                <div className="flex items-center justify-between mb-3 px-1">
                  <span className="px-4 py-1.5 rounded-full bg-[#64133D] text-[#FDE588] font-display font-bold text-xs tracking-wide shadow-sm">
                    {language === 'en' ? cat.title : cat.titleId}
                  </span>
                  <SparkleStar size={18} color="#64133D" delay={idx * 0.3} />
                </div>

                {/* Image Showcase Container */}
                <div
                  onClick={() => onSelectCategory(catId, 'detail')}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-[#F5E0A3] cursor-pointer mb-4"
                >
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Play arrow circle matching Figma Halaman 2 */}
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#64133D] text-[#FDE588] shadow-lg flex items-center justify-center border-2 border-white"
                  >
                    <Play className="w-4 h-4 ml-0.5 fill-current" />
                  </motion.div>
                </div>

                {/* Copy & Actions */}
                <div className="px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#8C285B] mb-1">
                      <Film className="w-3.5 h-3.5" />
                      <span>{cat.durationLabel}</span>
                    </div>
                    <p className="text-sm text-[#5B3D4B] leading-relaxed mb-5">
                      {language === 'en' ? cat.shortDesc : cat.shortDescId}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(catId, 'detail')}
                      className="flex-1 py-2.5 px-3 rounded-full bg-white hover:bg-[#FDF4F7] text-[#64133D] font-bold text-xs border border-[#EFD7E2] transition-colors cursor-pointer"
                    >
                      {language === 'en' ? 'View Details' : 'Lihat Detail'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(catId, 'customize')}
                      className="btn-shimmer flex-1 py-2.5 px-3 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] font-bold text-xs shadow-sm transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>{language === 'en' ? 'Customize' : 'Kustomisasi'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Studio Bespoke Commission Banner (Added Professional Polish) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 kabaria-grunge-plum rounded-[32px] p-7 sm:p-9 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl relative overflow-hidden"
        >
          <GoldenRings className="absolute -bottom-16 right-8 w-64 h-44 opacity-40" />
          <div className="relative z-10 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FDE588] text-[#4D0C2D] text-[11px] font-extrabold uppercase tracking-wider mb-2.5">
              {language === 'en' ? 'Custom Studio Request' : 'Permintaan Desain Khusus'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl">
              {language === 'en'
                ? 'Want a 100% bespoke chibi portrait & voiceover story?'
                : 'Ingin ilustrasi karakter chibi & video cerita khusus 100% kustom?'}
            </h2>
            <p className="text-sm text-white/85 mt-1.5">
              {language === 'en'
                ? 'Our illustrators can draw your custom outfit, pets, or family members into an animated invitation film.'
                : 'Ilustrator kami dapat menggambar busana adat, hewan peliharaan, atau anggota keluarga Anda ke dalam film undangan animasi.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setInquirySent(false);
              setInquiryOpen(true);
            }}
            className="relative z-10 btn-shimmer px-6 py-3.5 rounded-full bg-[#FDE588] text-[#4D0C2D] font-bold text-sm hover:bg-[#fcd956] transition-colors shrink-0 cursor-pointer"
          >
            {language === 'en' ? 'Request Custom Illustration' : 'Pesan Ilustrasi Kustom'}
          </button>
        </motion.div>
      </div>

      {/* Custom Illustration Request Modal */}
      <AnimatePresence>
        {inquiryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInquiryOpen(false)}
            className="fixed inset-0 z-50 bg-[#2A0719]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-[30px] p-6 sm:p-7 shadow-2xl border-2 border-[#FDE588] relative"
            >
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FDF4F7] text-[#64133D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {inquirySent ? (
                <div className="text-center py-6">
                  <div className="w-14 h-14 rounded-full bg-[#FFF5D6] text-[#64133D] flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#4D0C2D]">
                    {language === 'en' ? 'Brief Received!' : 'Permintaan Diterima!'}
                  </h3>
                  <p className="text-sm text-[#6E4D5D] mt-2 mb-5">
                    {language === 'en'
                      ? 'Thank you! In this interactive studio preview, your custom brief has been logged.'
                      : 'Terima kasih! Di pratinjau studio interaktif ini, catatan desain kustom Anda telah tersimpan.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquiryOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm cursor-pointer"
                  >
                    {language === 'en' ? 'Back to Categories' : 'Kembali ke Kategori'}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySent(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[#4D0C2D]">
                      {language === 'en' ? 'Custom Studio Brief' : 'Brief Desain Kustom'}
                    </h3>
                    <p className="text-xs text-[#6E4D5D] mt-0.5">
                      {language === 'en'
                        ? 'Tell us about your special event and character vision.'
                        : 'Ceritakan acara spesial dan karakter impian Anda.'}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#64133D] mb-1">
                      {language === 'en' ? 'Your Name' : 'Nama Anda'}
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Nadjma Khayla"
                      className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] text-sm focus:outline-none focus:border-[#64133D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#64133D] mb-1">
                      {language === 'en' ? 'Occasion & Notes' : 'Jenis Acara & Catatan'}
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder={
                        language === 'en'
                          ? 'E.g. Javanese traditional wedding attire chibi with pet cat...'
                          : 'Misal: Chibi kebaya pengantin adat Jawa dengan kucing kesayangan...'
                      }
                      className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] text-sm focus:outline-none focus:border-[#64133D]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-shimmer w-full py-3 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{language === 'en' ? 'Send Studio Brief' : 'Kirim Brief Studio'}</span>
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
