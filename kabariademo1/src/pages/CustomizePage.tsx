import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, Palette, RotateCcw, Sparkles } from 'lucide-react';
import { CATEGORY_TEMPLATES, CHARACTER_STYLES } from '../data/studioData';
import { CardThemeId, InvitationDraft, Language, MotionMood, PageId } from '../types';
import { InvitationCard } from '../components/InvitationCard';

interface CustomizePageProps {
  draft: InvitationDraft;
  language: Language;
  onUpdateDraft: (patch: Partial<InvitationDraft>) => void;
  onResetDraft: () => void;
  navigate: (page: PageId) => void;
}

export const CustomizePage: React.FC<CustomizePageProps> = ({
  draft,
  language,
  onUpdateDraft,
  onResetDraft,
  navigate,
}) => {
  const template = CATEGORY_TEMPLATES[draft.category];

  return (
    <div className="py-7 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navigation & Stepper matching Figma Customize */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <button
              type="button"
              onClick={() => navigate('detail')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] hover:text-[#4D0C2D] mb-2 group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>{language === 'en' ? 'Back to design' : 'Kembali ke detail desain'}</span>
            </button>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#4D0C2D]">
              {language === 'en' ? 'Make it yours' : 'Sesuaikan milik Anda'}
            </h1>
          </div>

          {/* Stepper: 1. Personalize / 2. Preview / 3. Finish */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF4F7] border border-[#EFD7E2] text-xs font-bold self-start sm:self-auto">
            <span className="px-2.5 py-1 rounded-full bg-[#64133D] text-[#FDE588]">
              1. {language === 'en' ? 'Personalize' : 'Personalisasi'}
            </span>
            <span className="text-[#B899A7]">/</span>
            <button
              type="button"
              onClick={() => navigate('preview')}
              className="text-[#7D5E6D] hover:text-[#64133D] cursor-pointer"
            >
              2. {language === 'en' ? 'Preview' : 'Pratinjau'}
            </button>
            <span className="text-[#B899A7]">/</span>
            <span className="text-[#9E7F8E]">
              3. {language === 'en' ? 'Finish' : 'Selesai'}
            </span>
          </div>
        </div>

        {/* Split Editor Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form Controls */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 bg-white rounded-[32px] p-5 sm:p-7 border border-[#EFD7E2] shadow-sm space-y-5"
          >
            {/* Selected Collection Banner (yellow banner from Figma) */}
            <div className="rounded-2xl bg-[#FDE588] p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={template.image}
                  alt={template.title}
                  className="w-16 h-11 rounded-xl object-cover border border-white/60 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-display font-bold text-sm text-[#4D0C2D] truncate">
                    {language === 'en' ? template.title : template.titleId}
                  </p>
                  <p className="text-xs text-[#64133D]/80 truncate">
                    Signature chibi collection
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onResetDraft}
                title={language === 'en' ? 'Reset to sample values' : 'Kembalikan contoh'}
                className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white text-[#64133D] text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{language === 'en' ? 'Reset' : 'Reset'}</span>
              </button>
            </div>

            {/* Form Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                  {language === 'en' ? 'Invitation Headline' : 'Judul Atas Undangan'}
                </label>
                <input
                  type="text"
                  value={draft.occasionHeader}
                  onChange={(e) => onUpdateDraft({ occasionHeader: e.target.value })}
                  placeholder={template.defaultHeader}
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] bg-[#FFFDFB] text-sm font-medium text-[#4D0C2D] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                  {language === 'en' ? template.nameFieldLabel : template.nameFieldLabelId}
                </label>
                <input
                  type="text"
                  value={draft.recipientName}
                  onChange={(e) => onUpdateDraft({ recipientName: e.target.value })}
                  placeholder={template.defaultData.recipientName}
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] bg-[#FFFDFB] text-sm font-semibold text-[#4D0C2D] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                    {language === 'en' ? 'Event date' : 'Tanggal acara'}
                  </label>
                  <input
                    type="text"
                    value={draft.eventDate}
                    onChange={(e) => onUpdateDraft({ eventDate: e.target.value })}
                    placeholder={template.defaultData.eventDate}
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] bg-[#FFFDFB] text-sm text-[#4D0C2D] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                    {language === 'en' ? 'Time' : 'Waktu'}
                  </label>
                  <input
                    type="text"
                    value={draft.eventTime}
                    onChange={(e) => onUpdateDraft({ eventTime: e.target.value })}
                    placeholder={template.defaultData.eventTime}
                    className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] bg-[#FFFDFB] text-sm text-[#4D0C2D] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                  {language === 'en' ? 'Venue' : 'Lokasi'}
                </label>
                <input
                  type="text"
                  value={draft.venue}
                  onChange={(e) => onUpdateDraft({ venue: e.target.value })}
                  placeholder={template.defaultData.venue}
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] bg-[#FFFDFB] text-sm text-[#4D0C2D] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#64133D] mb-1.5">
                  {language === 'en' ? 'Personal message' : 'Pesan personal'}
                </label>
                <textarea
                  rows={3}
                  value={draft.personalMessage}
                  onChange={(e) => onUpdateDraft({ personalMessage: e.target.value })}
                  placeholder={template.defaultData.personalMessage}
                  className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] bg-[#FFFDFB] text-sm text-[#4D0C2D] focus:outline-none focus:border-[#64133D] focus:ring-2 focus:ring-[#FDE588]/60"
                />
              </div>

              {/* Theme & Animation Mood Pickers */}
              <div className="pt-2 border-t border-[#F3E2EA] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#64133D] mb-2">
                    <Palette className="w-3.5 h-3.5" />
                    {language === 'en' ? 'Card Frame Theme' : 'Tema Bingkai Kartu'}
                  </span>
                  <div className="flex gap-2">
                    {(
                      [
                        { id: 'butter', label: 'Butter', bg: 'bg-[#FFF5C8] border-[#FDE588]' },
                        { id: 'blush', label: 'Blush', bg: 'bg-[#FDF0F5] border-[#F4C4D7]' },
                        { id: 'plum', label: 'Plum', bg: 'bg-[#64133D] text-white border-[#64133D]' },
                      ] as { id: CardThemeId; label: string; bg: string }[]
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onUpdateDraft({ theme: t.id })}
                        className={`flex-1 py-2 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer ${
                          t.bg
                        } ${
                          draft.theme === t.id
                            ? 'ring-2 ring-[#64133D] ring-offset-1 scale-[1.03]'
                            : 'opacity-75 hover:opacity-100'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-[#64133D] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    {language === 'en' ? 'Animation Effect' : 'Efek Animasi'}
                  </span>
                  <div className="flex gap-1.5">
                    {(['confetti', 'petals', 'sparkles'] as MotionMood[]).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => onUpdateDraft({ mood: m })}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize border transition-all cursor-pointer ${
                          draft.mood === m
                            ? 'bg-[#64133D] text-[#FDE588] border-[#64133D]'
                            : 'bg-[#FDF4F7] text-[#64133D] border-[#EFD7E2]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Character Artwork Selector */}
              <div>
                <label className="block text-xs font-bold text-[#64133D] mb-2">
                  {language === 'en' ? 'Character Style' : 'Gaya Karakter'}
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {CHARACTER_STYLES.map((c) => {
                    const selected = c.id === draft.characterId;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onUpdateDraft({ characterId: c.id })}
                        className={`shrink-0 flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#64133D] text-[#FDE588] border-[#64133D]'
                            : 'bg-[#FDF4F7] text-[#64133D] border-[#EFD7E2] hover:bg-[#F5E0EA]'
                        }`}
                      >
                        <img
                          src={c.image}
                          alt={c.name}
                          className="w-6 h-6 rounded-full object-cover bg-white"
                        />
                        <span>{language === 'en' ? c.name : c.nameId}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Primary CTA */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => navigate('preview')}
              className="btn-shimmer w-full py-4 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] font-bold text-base shadow-[0_14px_30px_-10px_rgba(100,19,61,0.5)] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>
                {language === 'en' ? 'Preview invitation' : 'Lihat pratinjau undangan'}
              </span>
            </motion.button>
          </motion.div>

          {/* Right: Live Instant Preview */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 lg:sticky lg:top-24 flex flex-col items-center"
          >
            <div className="mb-3 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFF5D6] border border-[#FDE588] text-xs font-bold text-[#64133D]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {language === 'en'
                  ? 'Live Interactive Preview — Updates as you type'
                  : 'Pratinjau Langsung — Berubah otomatis saat mengetik'}
              </span>
            </div>

            <InvitationCard draft={draft} language={language} />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
