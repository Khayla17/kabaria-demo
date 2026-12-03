import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Film, Sparkles, Wand2 } from 'lucide-react';
import {
  CATEGORY_TEMPLATES,
  CHARACTER_STYLES,
  CUSTOMIZATION_PILLARS,
} from '../data/studioData';
import { CategoryId, InvitationDraft, Language, PageId } from '../types';
import { ParticleStage } from '../components/KabariaArt';

interface DetailPageProps {
  category: CategoryId;
  draft: InvitationDraft;
  language: Language;
  onUpdateDraft: (patch: Partial<InvitationDraft>) => void;
  navigate: (page: PageId) => void;
}

export const DetailPage: React.FC<DetailPageProps> = ({
  category,
  draft,
  language,
  onUpdateDraft,
  navigate,
}) => {
  const template = CATEGORY_TEMPLATES[category];
  const [motionActive, setMotionActive] = useState(true);

  const selectedChar =
    CHARACTER_STYLES.find((c) => c.id === draft.characterId) || CHARACTER_STYLES[0];

  return (
    <div className="py-7 sm:py-11">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link matching Figma Detail screen */}
        <button
          type="button"
          onClick={() => navigate('categories')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] hover:text-[#4D0C2D] mb-6 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{language === 'en' ? 'Back to categories' : 'Kembali ke kategori'}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Collection Showcase Card (from Figma Detail) */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="mb-5 lg:hidden">
              <h1 className="font-display font-bold text-3xl text-[#4D0C2D]">
                {language === 'en' ? template.title : template.titleId}
              </h1>
              <p className="text-sm text-[#6E4D5D] mt-1">
                {language === 'en'
                  ? 'A personal invitation for your special moment.'
                  : 'Undangan personal untuk momen spesial Anda.'}
              </p>
            </div>

            <div className="relative rounded-[32px] bg-[#FDE588] p-4 sm:p-5 shadow-[0_22px_50px_-18px_rgba(100,19,61,0.28)] border border-[#F7D65B] overflow-hidden">
              <ParticleStage mood={template.defaultMood} active={motionActive} />

              <motion.div
                animate={motionActive ? { scale: [1, 1.015, 1] } : { scale: 1 }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 rounded-2xl overflow-hidden bg-white shadow-md aspect-[16/10]"
              >
                <img
                  src={template.image}
                  alt={template.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Collection Footer Bar inside yellow card */}
              <div className="relative z-20 mt-4 flex items-center justify-between gap-2 px-1">
                <span className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#64133D]">
                  {template.badge}
                </span>

                <button
                  type="button"
                  onClick={() => setMotionActive((m) => !m)}
                  className="px-3 py-1.5 rounded-full bg-white/85 hover:bg-white text-[#64133D] text-[11px] font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>
                    {motionActive
                      ? language === 'en'
                        ? 'Motion On'
                        : 'Animasi Aktif'
                      : language === 'en'
                        ? 'Motion Paused'
                        : 'Animasi Dijeda'}
                  </span>
                </button>
              </div>
            </div>

            {/* Quick Character Style Switcher */}
            <div className="mt-6 rounded-3xl bg-[#FDF4F7] border border-[#EFD7E2] p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#64133D]">
                  {language === 'en' ? 'Pair with Character Style' : 'Padukan Gaya Karakter'}
                </span>
                <span className="text-xs font-semibold text-[#8C285B]">
                  {language === 'en' ? selectedChar.name : selectedChar.nameId}
                </span>
              </div>
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {CHARACTER_STYLES.map((char) => {
                  const active = char.id === draft.characterId;
                  return (
                    <button
                      key={char.id}
                      type="button"
                      onClick={() => onUpdateDraft({ characterId: char.id })}
                      className={`relative shrink-0 w-14 h-14 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                        active
                          ? 'border-[#64133D] ring-2 ring-[#FDE588] scale-105'
                          : 'border-white opacity-80 hover:opacity-100'
                      }`}
                      title={char.name}
                    >
                      <img
                        src={char.image}
                        alt={char.name}
                        style={
                          char.objectPosition
                            ? { objectPosition: char.objectPosition }
                            : undefined
                        }
                        className={`w-full h-full object-cover ${char.imageScale || ''}`}
                      />
                      {active && (
                        <span className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-[#64133D] text-[#FDE588] flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Details & Pillars (from Figma Detail) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="hidden lg:block mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF4F7] border border-[#EFD7E2] text-[#64133D] text-xs font-bold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{template.durationLabel}</span>
              </span>
              <h1 className="font-display font-bold text-4xl text-[#4D0C2D]">
                {language === 'en' ? template.title : template.titleId}
              </h1>
              <p className="text-base text-[#6E4D5D] mt-1.5">
                {language === 'en'
                  ? 'A personal invitation for your special moment.'
                  : 'Undangan personal untuk momen spesial Anda.'}
              </p>
            </div>

            <div className="rounded-3xl bg-white border border-[#F0DCE5] p-6 shadow-xs mb-6">
              <h2 className="font-display font-bold text-2xl text-[#64133D]">
                {language === 'en' ? template.editorialTitle : template.editorialTitleId}
              </h2>
              <p className="text-sm sm:text-base text-[#6E4D5D] mt-1.5 leading-relaxed">
                {language === 'en'
                  ? template.editorialSubtitle
                  : template.editorialSubtitleId}
              </p>
            </div>

            <div className="mb-7">
              <h3 className="font-display font-bold text-base text-[#4D0C2D] mb-3">
                {language === 'en'
                  ? 'Make every detail feel like you'
                  : 'Buat setiap detail terasa seperti Anda'}
              </h3>

              <div className="space-y-3">
                {CUSTOMIZATION_PILLARS.map((pillar, idx) => (
                  <motion.div
                    key={pillar.num}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.18 + idx * 0.08 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#FDF4F7] border border-[#F3DFE8]"
                  >
                    <span className="w-9 h-9 rounded-xl bg-white text-[#64133D] font-display font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
                      {pillar.num}
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-[#4D0C2D]">
                        {language === 'en' ? pillar.title : pillar.titleId}
                      </h4>
                      <p className="text-xs text-[#7D5E6D] mt-0.5">
                        {language === 'en' ? pillar.desc : pillar.descId}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Primary CTA matching Figma */}
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('customize')}
                className="btn-shimmer flex-1 py-4 px-6 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] font-bold text-base shadow-[0_14px_30px_-10px_rgba(100,19,61,0.5)] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wand2 className="w-4 h-4" />
                <span>
                  {language === 'en' ? 'Customize this design' : 'Kustomisasi desain ini'}
                </span>
              </motion.button>

              <button
                type="button"
                onClick={() => navigate('preview')}
                className="py-4 px-6 rounded-full bg-[#FDF4F7] hover:bg-[#F7E5ED] text-[#64133D] font-bold text-sm border border-[#EFD7E2] transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Quick Preview' : 'Pratinjau Cepat'}
              </button>
            </div>

            <p className="text-center sm:text-left text-xs text-[#8C6E7C] mt-4">
              Kabaria! • Made personal, made memorable
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
