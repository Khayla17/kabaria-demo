import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Film,
  Heart,
  Palette,
  Search,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import {
  CATEGORY_TEMPLATES,
  CHARACTER_STYLES,
  PASTEL_SWATCHES,
} from '../data/studioData';
import { CategoryId, CharacterStyle, Language, PageId } from '../types';
import { GoldenRings, SparkleStar } from '../components/KabariaArt';

interface HomePageProps {
  language: Language;
  navigate: (page: PageId) => void;
  selectedCharacterId: string;
  onSelectCharacter: (char: CharacterStyle, goToCustomize?: boolean) => void;
  onSelectCategory: (category: CategoryId, target?: 'detail' | 'customize') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  language,
  navigate,
  selectedCharacterId,
  onSelectCharacter,
  onSelectCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSwatch, setActiveSwatch] = useState(PASTEL_SWATCHES[2].id);
  const [activeTag, setActiveTag] = useState<string>('All');
  const [spotlightChar, setSpotlightChar] = useState<CharacterStyle | null>(null);

  const filterTags = ['All', 'Wedding', 'Birthday', 'Graduation', 'Chibi'];

  const filteredCharacters = useMemo(() => {
    return CHARACTER_STYLES.filter((char) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        char.name.toLowerCase().includes(q) ||
        char.nameId.toLowerCase().includes(q) ||
        char.subtitle.toLowerCase().includes(q) ||
        char.tags.some((t) => t.toLowerCase().includes(q));
      const matchesTag =
        activeTag === 'All' ||
        char.tags.some((t) => t.toLowerCase() === activeTag.toLowerCase());
      return matchesQuery && matchesTag;
    });
  }, [searchQuery, activeTag]);

  const currentSwatchObj =
    PASTEL_SWATCHES.find((s) => s.id === activeSwatch) || PASTEL_SWATCHES[2];

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION (Upgraded Halaman 1) */}
      <section className="relative pt-6 pb-12 sm:pt-10 sm:pb-16">
        {/* Background subtle aura */}
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full blur-3xl opacity-35 transition-colors duration-700"
          style={{ backgroundColor: currentSwatchObj.color }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Search Bar (from Figma Halaman 1) */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl mx-auto mb-8 sm:mb-10"
          >
            <div className="relative flex items-center bg-[#FDE588] rounded-full p-1.5 shadow-[0_8px_24px_-8px_rgba(100,19,61,0.18)] border border-[#F7D65B]">
              <Search className="w-4 h-4 text-[#64133D] ml-3.5 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'en'
                    ? 'Search character styles, wedding, birthday, graduation...'
                    : 'Cari gaya karakter, pernikahan, ulang tahun, wisuda...'
                }
                className="w-full bg-transparent px-3 py-1.5 text-sm font-medium text-[#4D0C2D] placeholder:text-[#64133D]/65 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mr-1 p-1.5 rounded-full text-[#64133D]/70 hover:bg-white/60 cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('character-gallery');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-1.5 rounded-full bg-[#64133D] text-[#FDE588] text-xs font-bold hover:bg-[#4D0C2D] transition-colors shrink-0 cursor-pointer"
              >
                {language === 'en' ? 'Explore' : 'Cari'}
              </button>
            </div>
          </motion.div>

          {/* Main Hero Card + Live Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
            {/* Left: Kabaria! Creative Studio Plum Card (from Figma Halaman 1) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 kabaria-grunge-plum rounded-[32px] p-7 sm:p-10 text-white relative overflow-hidden shadow-[0_24px_55px_-16px_rgba(77,12,45,0.45)] flex flex-col justify-between"
            >
              <GoldenRings className="absolute -top-12 -right-12 w-72 h-52 opacity-55" />
              <SparkleStar className="absolute bottom-8 right-10" color="#FDE588" size={22} />

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 border border-white/20 text-[#FDE588] text-xs font-bold tracking-wide mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {language === 'en'
                      ? 'CUSTOM ANIMATED DIGITAL INVITATIONS'
                      : 'UNDANGAN DIGITAL ANIMASI KUSTOM'}
                  </span>
                </div>

                <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] tracking-tight mb-4">
                  Kabaria!{' '}
                  <span className="text-[#FDE588]">Creative Studio</span>
                </h1>

                <p className="text-white/90 text-sm sm:text-base lg:text-[17px] leading-relaxed max-w-xl mb-7">
                  {language === 'en'
                    ? 'Provides custom animated digital invitation videos and storytelling, transforming conventional, rigid invitations into personal, aesthetic, and emotionally engaging visual works.'
                    : 'Menghadirkan video undangan digital animasi dan penceritaan visual yang personal, estetis, dan menyentuh emosi—mengubah undangan konvensional yang kaku menjadi karya penuh makna.'}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('categories')}
                    className="btn-shimmer px-6 py-3.5 rounded-full bg-[#FDE588] text-[#4D0C2D] font-bold text-sm shadow-lg hover:bg-[#fcd956] transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>
                      {language === 'en' ? 'Explore Categories' : 'Lihat Kategori Undangan'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('guest')}
                    className="px-5 py-3.5 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Film className="w-4 h-4 text-[#FDE588]" />
                    <span>
                      {language === 'en' ? 'Try Envelope Demo' : 'Coba Demo Amplop'}
                    </span>
                  </motion.button>
                </div>
              </div>

              {/* Pastel Swatches Strip (matching Figma Halaman 1 decorative palette blocks!) */}
              <div className="relative z-10 mt-8 pt-6 border-t border-white/15">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-white/75 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-[#FDE588]" />
                    {language === 'en'
                      ? 'Studio Mood Palette:'
                      : 'Palet Warna Studio:'}{' '}
                    <strong className="text-[#FDE588]">{currentSwatchObj.label}</strong>
                  </span>
                  <div className="flex items-center gap-2">
                    {PASTEL_SWATCHES.map((swatch) => {
                      const isSel = swatch.id === activeSwatch;
                      return (
                        <motion.button
                          key={swatch.id}
                          type="button"
                          whileHover={{ y: -3, scale: 1.08 }}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setActiveSwatch(swatch.id)}
                          style={{ backgroundColor: swatch.color }}
                          title={swatch.label}
                          className={`h-6 w-9 sm:w-11 rounded-lg transition-all cursor-pointer ${
                            isSel
                              ? 'ring-2 ring-[#FDE588] ring-offset-2 ring-offset-[#64133D] -translate-y-0.5'
                              : 'opacity-85 hover:opacity-100'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Interactive Animated Story Stage Preview */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-5 rounded-[32px] p-6 sm:p-7 border border-[#F2DFE8] bg-[#FDF4F7] relative overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#64133D]/70">
                  {language === 'en' ? 'Featured Collections' : 'Koleksi Unggulan'}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white text-[11px] font-bold text-[#64133D] border border-[#EFD7E2]">
                  3 {language === 'en' ? 'Themes' : 'Tema'}
                </span>
              </div>

              {/* Stacked interactive quick-launch cards */}
              <div className="space-y-3 my-auto">
                {(['birthday', 'wedding', 'graduation'] as CategoryId[]).map((catId, idx) => {
                  const cat = CATEGORY_TEMPLATES[catId];
                  return (
                    <motion.div
                      key={catId}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + idx * 0.08 }}
                      whileHover={{ x: 4, scale: 1.01 }}
                      onClick={() => onSelectCategory(catId, 'detail')}
                      className="group bg-white rounded-2xl p-3 border border-[#F0DCE5] hover:border-[#64133D]/40 shadow-xs hover:shadow-md transition-all flex items-center gap-3.5 cursor-pointer"
                    >
                      <div className="w-20 h-14 rounded-xl overflow-hidden shrink-0 border border-[#F5E6EC]">
                        <img
                          src={cat.image}
                          alt={cat.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFF5D6] text-[#64133D]">
                            {catId}
                          </span>
                          <span className="text-[11px] text-[#8C6E7C] font-medium">
                            {cat.durationLabel}
                          </span>
                        </div>
                        <h3 className="font-display font-bold text-base text-[#4D0C2D] truncate mt-0.5">
                          {language === 'en' ? cat.title : cat.titleId}
                        </h3>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#FDF4F7] group-hover:bg-[#64133D] text-[#64133D] group-hover:text-[#FDE588] flex items-center justify-center transition-colors shrink-0">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => navigate('categories')}
                className="mt-5 w-full py-3 rounded-full bg-white hover:bg-[#64133D] text-[#64133D] hover:text-[#FDE588] font-bold text-xs border border-[#EED5E0] transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Open Full Category Catalog →' : 'Buka Katalog Kategori Lengkap →'}
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CUSTOM CHARACTER GALLERY SECTION (Figma Halaman 1 Core) */}
      <section id="character-gallery" className="py-10 sm:py-14 bg-[#FFFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-[#64133D] mb-1.5">
                <SparkleStar size={16} color="#64133D" />
                <span className="text-xs font-extrabold uppercase tracking-widest">
                  {language === 'en' ? 'Interactive Character Studio' : 'Studio Karakter Interaktif'}
                </span>
                <SparkleStar size={16} color="#F7CE46" delay={0.5} />
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#4D0C2D]">
                {language === 'en' ? 'Custom Character Gallery' : 'Galeri Karakter Kustom'}
              </h2>
              <p className="text-sm sm:text-base text-[#6E4D5D] mt-1">
                {language === 'en'
                  ? 'Select Your Character Style — click any character to preview and apply it to your invitation.'
                  : 'Pilih Gaya Karakter Anda — klik karakter mana saja untuk pratinjau dan terapkan ke undangan.'}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {filterTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTag === tag
                      ? 'bg-[#64133D] text-[#FDE588] shadow-xs'
                      : 'bg-[#FDF4F7] text-[#64133D] hover:bg-[#F6E2EB]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filteredCharacters.length === 0 ? (
            <div className="rounded-3xl border-2 border-dashed border-[#E8D2DC] bg-[#FDF4F7]/50 py-14 text-center">
              <p className="font-display font-bold text-lg text-[#64133D]">
                {language === 'en'
                  ? 'No character styles match your search.'
                  : 'Tidak ada gaya karakter yang cocok dengan pencarian.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveTag('All');
                }}
                className="mt-3 px-4 py-2 rounded-full bg-[#64133D] text-[#FDE588] text-xs font-bold cursor-pointer"
              >
                {language === 'en' ? 'Reset filters' : 'Reset filter'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredCharacters.map((char, idx) => {
                const isSelected = char.id === selectedCharacterId;
                return (
                  <motion.div
                    key={char.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -6 }}
                    onClick={() => setSpotlightChar(char)}
                    className={`group relative rounded-3xl bg-white border-2 p-3 transition-all cursor-pointer shadow-xs hover:shadow-[0_18px_40px_-14px_rgba(100,19,61,0.22)] ${
                      isSelected
                        ? 'border-[#64133D] ring-4 ring-[#FDE588]/60'
                        : 'border-[#F0DCE5] hover:border-[#64133D]/50'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-4 right-4 z-20 px-2.5 py-1 rounded-full bg-[#64133D] text-[#FDE588] text-[10px] font-bold flex items-center gap-1 shadow-sm">
                        <Check className="w-3 h-3" />
                        <span>{language === 'en' ? 'Active' : 'Aktif'}</span>
                      </div>
                    )}

                    <div
                      className="w-full aspect-square rounded-2xl overflow-hidden mb-3 relative"
                      style={{ backgroundColor: char.accentColor }}
                    >
                      <img
                        src={char.image}
                        alt={char.name}
                        style={
                          char.objectPosition
                            ? { objectPosition: char.objectPosition }
                            : undefined
                        }
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          char.imageScale || ''
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#4D0C2D]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <span className="text-[11px] font-bold text-[#FDE588] flex items-center gap-1">
                          <Wand2 className="w-3.5 h-3.5" />
                          {language === 'en' ? 'Preview & Use' : 'Pratinjau & Pakai'}
                        </span>
                      </div>
                    </div>

                    <div className="px-1">
                      <h3 className="font-display font-bold text-base text-[#4D0C2D] truncate">
                        {language === 'en' ? char.name : char.nameId}
                      </h3>
                      <p className="text-xs text-[#7D5E6D] line-clamp-2 mt-0.5 min-h-[32px]">
                        {language === 'en' ? char.subtitle : char.subtitleId}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {char.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FDF4F7] text-[#64133D]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* HOW IT WORKS STUDIO STRIP (Professional Polish) */}
      <section className="py-12 sm:py-16 bg-[#FDF4F7] border-t border-[#F2DFE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#64133D]/70">
              {language === 'en' ? 'Seamless Storytelling Workflow' : 'Alur Pembuatan Cepat'}
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#4D0C2D] mt-1">
              {language === 'en'
                ? 'From character style to animated invitation in minutes'
                : 'Dari gaya karakter ke undangan animasi dalam hitungan menit'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                icon: <Heart className="w-5 h-5" />,
                title: language === 'en' ? 'Choose Character & Theme' : 'Pilih Karakter & Tema',
                desc:
                  language === 'en'
                    ? 'Pick Birthday, Wedding, or Graduation and pair it with your favorite chibi artwork.'
                    : 'Pilih tema Ulang Tahun, Pernikahan, atau Wisuda lalu padukan dengan karakter chibi favorit.',
              },
              {
                step: '02',
                icon: <Wand2 className="w-5 h-5" />,
                title: language === 'en' ? 'Personalize Every Detail' : 'Personalisasi Setiap Detail',
                desc:
                  language === 'en'
                    ? 'Edit names, event date, time, venue, personal message, and motion mood with live preview.'
                    : 'Ubah nama, tanggal, waktu, lokasi, pesan personal, dan efek animasi dengan pratinjau langsung.',
              },
              {
                step: '03',
                icon: <Film className="w-5 h-5" />,
                title: language === 'en' ? 'Play Story & Share Envelope' : 'Putar Animasi & Bagikan',
                desc:
                  language === 'en'
                    ? 'Watch the animated invitation story and send guests an interactive wax-seal envelope with RSVP.'
                    : 'Putar cerita animasi undangan dan kirim amplop interaktif lengkap dengan RSVP tamu.',
              },
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-6 border border-[#F0DCE5] shadow-xs"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#64133D] text-[#FDE588] flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="font-display font-bold text-2xl text-[#64133D]/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#4D0C2D] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#6E4D5D] leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CHARACTER SPOTLIGHT MODAL */}
      <AnimatePresence>
        {spotlightChar && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSpotlightChar(null)}
            className="fixed inset-0 z-50 bg-[#2A0719]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-[32px] p-6 shadow-2xl border-2 border-[#FDE588] relative"
            >
              <button
                type="button"
                onClick={() => setSpotlightChar(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FDF4F7] text-[#64133D] flex items-center justify-center hover:bg-[#F5DCE6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className="w-full aspect-square max-h-[260px] rounded-2xl overflow-hidden mb-5 border border-[#F2DFE8]"
                style={{ backgroundColor: spotlightChar.accentColor }}
              >
                <img
                  src={spotlightChar.image}
                  alt={spotlightChar.name}
                  style={
                    spotlightChar.objectPosition
                      ? { objectPosition: spotlightChar.objectPosition }
                      : undefined
                  }
                  className={`w-full h-full object-contain ${spotlightChar.imageScale || ''}`}
                />
              </div>

              <div className="flex flex-wrap gap-1.5 mb-2">
                {spotlightChar.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FFF5D6] text-[#64133D]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="font-display font-bold text-2xl text-[#4D0C2D]">
                {language === 'en' ? spotlightChar.name : spotlightChar.nameId}
              </h3>
              <p className="text-sm text-[#6E4D5D] mt-1 mb-6">
                {language === 'en' ? spotlightChar.subtitle : spotlightChar.subtitleId}
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onSelectCharacter(spotlightChar, false);
                    setSpotlightChar(null);
                  }}
                  className="flex-1 py-3 rounded-full bg-[#FDF4F7] text-[#64133D] font-bold text-sm hover:bg-[#F5DCE6] transition-colors cursor-pointer"
                >
                  {language === 'en' ? 'Select Style' : 'Pilih Karakter'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCharacter(spotlightChar, true);
                    setSpotlightChar(null);
                  }}
                  className="btn-shimmer flex-1 py-3 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm hover:bg-[#4D0C2D] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {language === 'en' ? 'Customize Now' : 'Kustomisasi Sekarang'}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
