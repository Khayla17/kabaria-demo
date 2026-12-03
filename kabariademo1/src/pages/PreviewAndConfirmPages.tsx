import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  Film,
  LayoutTemplate,
  MailOpen,
  Plus,
  Sparkles,
} from 'lucide-react';
import { InvitationDraft, Language, PageId } from '../types';
import { InvitationCard } from '../components/InvitationCard';
import { ParticleStage } from '../components/KabariaArt';

interface PreviewPageProps {
  draft: InvitationDraft;
  language: Language;
  navigate: (page: PageId) => void;
  onFinishCreation: () => void;
}

export const PreviewPage: React.FC<PreviewPageProps> = ({
  draft,
  language,
  navigate,
  onFinishCreation,
}) => {
  const [storyMode, setStoryMode] = useState(true);

  return (
    <div className="py-7 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Stepper matching Figma Preview */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <button
              type="button"
              onClick={() => navigate('customize')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] hover:text-[#4D0C2D] mb-2 group cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>{language === 'en' ? 'Edit invitation' : 'Ubah undangan'}</span>
            </button>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#4D0C2D]">
              {language === 'en' ? 'Your invitation, ready' : 'Undangan Anda siap'}
            </h1>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF4F7] border border-[#EFD7E2] text-xs font-bold self-start sm:self-auto">
            <button
              type="button"
              onClick={() => navigate('customize')}
              className="text-[#7D5E6D] hover:text-[#64133D] cursor-pointer"
            >
              1. {language === 'en' ? 'Personalize' : 'Personalisasi'}
            </button>
            <span className="text-[#B899A7]">/</span>
            <span className="px-2.5 py-1 rounded-full bg-[#64133D] text-[#FDE588]">
              2. {language === 'en' ? 'Preview' : 'Pratinjau'}
            </span>
            <span className="text-[#B899A7]">/</span>
            <span className="text-[#9E7F8E]">
              3. {language === 'en' ? 'Finish' : 'Selesai'}
            </span>
          </div>
        </div>

        {/* Mode Switcher: Animated Story vs Static Card */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex p-1.5 rounded-full bg-[#FDF4F7] border border-[#EFD7E2] gap-1">
            <button
              type="button"
              onClick={() => setStoryMode(true)}
              className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                storyMode
                  ? 'bg-[#64133D] text-[#FDE588] shadow-xs'
                  : 'text-[#64133D]/75 hover:text-[#64133D]'
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              <span>
                {language === 'en' ? 'Animated Story Mode' : 'Mode Cerita Animasi'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setStoryMode(false)}
              className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                !storyMode
                  ? 'bg-[#64133D] text-[#FDE588] shadow-xs'
                  : 'text-[#64133D]/75 hover:text-[#64133D]'
              }`}
            >
              <LayoutTemplate className="w-3.5 h-3.5" />
              <span>{language === 'en' ? 'Full Card View' : 'Tampilan Kartu Penuh'}</span>
            </button>
          </div>
        </div>

        {/* Invitation Card */}
        <InvitationCard draft={draft} language={language} storyMode={storyMode} />

        {/* Action Buttons matching Figma Preview */}
        <div className="max-w-[430px] mx-auto mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('customize')}
            className="px-6 py-3.5 rounded-full bg-[#FDF4F7] hover:bg-[#F7E5ED] text-[#64133D] font-bold text-sm border border-[#EFD7E2] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            <span>{language === 'en' ? 'Edit' : 'Ubah'}</span>
          </button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onFinishCreation}
            className="btn-shimmer flex-1 py-3.5 px-6 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] font-bold text-sm shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {language === 'en' ? 'Finish & Save Invitation' : 'Selesai & Simpan Undangan'}
            </span>
          </motion.button>
        </div>

        <div className="text-center mt-4">
          <button
            type="button"
            onClick={() => navigate('guest')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8C285B] hover:text-[#64133D] underline underline-offset-4 cursor-pointer"
          >
            <MailOpen className="w-3.5 h-3.5" />
            <span>
              {language === 'en'
                ? 'Preview interactive Guest Envelope & RSVP view'
                : 'Coba tampilan Amplop Tamu & RSVP interaktif'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ConfirmationPageProps {
  draft: InvitationDraft;
  language: Language;
  navigate: (page: PageId) => void;
  onCreateAnother: () => void;
}

export const ConfirmationPage: React.FC<ConfirmationPageProps> = ({
  draft,
  language,
  navigate,
  onCreateAnother,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#guest-${draft.id}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard fallback
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="py-8 sm:py-12 relative overflow-hidden">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigate('categories')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] hover:text-[#4D0C2D] mb-4 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{language === 'en' ? 'Explore categories' : 'Jelajahi kategori'}</span>
        </button>

        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#4D0C2D]">
          {language === 'en'
            ? 'A little magic, made by you.'
            : 'Sedikit keajaiban, karya Anda.'}
        </h1>
        <p className="text-sm sm:text-base text-[#6E4D5D] mt-1 mb-6">
          {language === 'en'
            ? `Your invitation for ${draft.recipientName} is complete and saved.`
            : `Undangan Anda untuk ${draft.recipientName} telah selesai dan tersimpan.`}
        </p>

        {/* Plum Hero Confirmation Card matching Figma Invitation · Confirmation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative kabaria-grunge-plum rounded-[32px] p-8 sm:p-10 text-center text-white shadow-[0_24px_55px_-16px_rgba(100,19,61,0.45)] overflow-hidden mb-8"
        >
          <ParticleStage mood="confetti" active />
          <div className="relative z-20">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FDE588] text-[#4D0C2D] font-extrabold text-[11px] tracking-[0.14em] uppercase mb-5 shadow-sm">
              {language === 'en' ? 'INVITATION READY' : 'UNDANGAN SIAP'}
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mb-2">
              Your moment.
              <br />
              Your story.
            </h2>
            <p className="text-sm text-white/85">
              {language === 'en'
                ? 'A personal invitation, from start to finish.'
                : 'Undangan personal, dari awal hingga akhir.'}
            </p>
          </div>
        </motion.div>

        {/* Journey Recap matching Figma */}
        <div className="mb-8">
          <h3 className="font-display font-bold text-base text-[#4D0C2D] mb-3">
            {language === 'en'
              ? "You've explored the whole journey"
              : 'Anda telah menyelesaikan seluruh alur'}
          </h3>
          <div className="space-y-2.5">
            {[
              {
                num: '01',
                title: language === 'en' ? 'Choose a design' : 'Pilih desain',
                desc:
                  language === 'en'
                    ? 'Three collections for your special day.'
                    : 'Tiga koleksi untuk hari spesial Anda.',
              },
              {
                num: '02',
                title: language === 'en' ? 'Make it personal' : 'Buat jadi personal',
                desc:
                  language === 'en'
                    ? 'Names, dates, places, and a message.'
                    : 'Nama, tanggal, lokasi, dan pesan hangat.',
              },
              {
                num: '03',
                title: language === 'en' ? 'Preview your invitation' : 'Pratinjau undangan',
                desc:
                  language === 'en'
                    ? 'See everything come together in motion.'
                    : 'Lihat semuanya menyatu dalam animasi.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#FDF4F7] border border-[#F2DFE8]"
              >
                <span className="w-9 h-9 rounded-xl bg-white text-[#64133D] font-display font-bold text-sm flex items-center justify-center shadow-xs shrink-0">
                  {step.num}
                </span>
                <div>
                  <h4 className="font-bold text-sm text-[#4D0C2D]">{step.title}</h4>
                  <p className="text-xs text-[#7D5E6D]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Post-Completion Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('guest')}
            className="btn-shimmer py-3.5 px-5 rounded-full bg-[#FDE588] text-[#4D0C2D] font-bold text-sm shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <MailOpen className="w-4 h-4" />
            <span>
              {language === 'en' ? 'Open Guest Envelope' : 'Buka Amplop Tamu'}
            </span>
          </motion.button>

          <button
            type="button"
            onClick={handleCopyShareLink}
            className="py-3.5 px-5 rounded-full bg-[#FDF4F7] hover:bg-[#F7E5ED] text-[#64133D] border border-[#EFD7E2] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>
              {copied
                ? language === 'en'
                  ? 'Link Copied!'
                  : 'Tautan Disalin!'
                : language === 'en'
                  ? 'Copy Share Link'
                  : 'Salin Tautan Undangan'}
            </span>
          </button>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.985 }}
          onClick={onCreateAnother}
          className="btn-shimmer w-full py-4 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] font-bold text-base shadow-lg flex items-center justify-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>
            {language === 'en' ? 'Create another invitation' : 'Buat undangan lainnya'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
