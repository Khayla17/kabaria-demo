import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, MapPin, Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CATEGORY_TEMPLATES, CHARACTER_STYLES } from '../data/studioData';
import { CardThemeId, InvitationDraft, Language } from '../types';
import { ParticleStage, SparkleStar } from './KabariaArt';

interface InvitationCardProps {
  draft: InvitationDraft;
  language: Language;
  storyMode?: boolean;
  compact?: boolean;
}

const THEME_STYLES: Record<
  CardThemeId,
  {
    outer: string;
    inner: string;
    overline: string;
    title: string;
    subtitle: string;
    detailsBox: string;
    detailsText: string;
    footer: string;
  }
> = {
  butter: {
    outer: 'bg-[#FFF9E2] border-[#FDE588]',
    inner: 'bg-[#FFFDF6]',
    overline: 'text-[#8C285B]',
    title: 'text-[#64133D]',
    subtitle: 'text-[#6F5360]',
    detailsBox: 'bg-[#64133D] text-white',
    detailsText: 'text-[#FDE588]',
    footer: 'text-[#8C285B]/80',
  },
  blush: {
    outer: 'bg-[#FDF0F5] border-[#F4C4D7]',
    inner: 'bg-white',
    overline: 'text-[#7A1C4D]',
    title: 'text-[#5A1137]',
    subtitle: 'text-[#6E4D5D]',
    detailsBox: 'bg-[#5A1137] text-white',
    detailsText: 'text-[#FBCFE8]',
    footer: 'text-[#7A1C4D]/80',
  },
  plum: {
    outer: 'bg-[#591036] border-[#FDE588]/60',
    inner: 'bg-[#64133D]',
    overline: 'text-[#FDE588]',
    title: 'text-white',
    subtitle: 'text-[#F8DCE7]',
    detailsBox: 'bg-[#FDE588] text-[#4D0C2D]',
    detailsText: 'text-[#64133D]',
    footer: 'text-[#FDE588]/85',
  },
};

function playSoftChime(step: number) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const freq = notes[step % notes.length];
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.55);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {
    // Ignore audio context restrictions
  }
}

export const InvitationCard: React.FC<InvitationCardProps> = ({
  draft,
  language,
  storyMode = false,
  compact = false,
}) => {
  const template = CATEGORY_TEMPLATES[draft.category];
  const character =
    CHARACTER_STYLES.find((c) => c.id === draft.characterId) ||
    CHARACTER_STYLES.find((c) => c.recommendedCategory === draft.category) ||
    CHARACTER_STYLES[0];
  const theme = THEME_STYLES[draft.theme];

  // Storyboard playback state (4 animated scenes)
  const [isPlaying, setIsPlaying] = useState(storyMode);
  const [scene, setScene] = useState<number>(storyMode ? 0 : 3);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    if (!storyMode) {
      setIsPlaying(false);
      setScene(3);
      return;
    }
    setIsPlaying(true);
    setScene(0);
  }, [storyMode]);

  useEffect(() => {
    if (!storyMode || !isPlaying) return;
    const timer = setInterval(() => {
      setScene((prev) => {
        const next = prev < 3 ? prev + 1 : 0;
        if (soundOn) playSoftChime(next);
        return next;
      });
    }, 2600);
    return () => clearInterval(timer);
  }, [storyMode, isPlaying, soundOn]);

  const artworkSrc =
    character.id === 'romantic-couple' ||
    character.id === 'party-plushies' ||
    character.id === 'grad-trio'
      ? character.image
      : template.image;

  const showCharacterBadge =
    character.id !== 'romantic-couple' &&
    character.id !== 'party-plushies' &&
    character.id !== 'grad-trio';

  const sceneLabels =
    language === 'en'
      ? ['Opening', 'Character', 'Message', 'Save the Date']
      : ['Pembuka', 'Karakter', 'Pesan', 'Catat Tanggal'];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Story Mode Controls Bar */}
      {storyMode && (
        <div className="w-full max-w-[430px] mb-3 px-3 py-2 rounded-2xl bg-[#FDF4F7] border border-[#EFD7E2] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="w-8 h-8 rounded-full bg-[#64133D] text-[#FDE588] flex items-center justify-center hover:bg-[#4D0C2D] transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setScene(0);
                setIsPlaying(true);
              }}
              className="w-8 h-8 rounded-full bg-white text-[#64133D] border border-[#EFD7E2] flex items-center justify-center hover:bg-[#FFF9E2] transition-colors cursor-pointer"
              aria-label="Replay story"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                soundOn
                  ? 'bg-[#FDE588] border-[#F7CE46] text-[#64133D]'
                  : 'bg-white border-[#EFD7E2] text-[#64133D]/60'
              }`}
              title={soundOn ? 'Mute chimes' : 'Enable gentle chimes'}
            >
              {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>

          <div className="flex-1 flex items-center gap-1.5">
            {sceneLabels.map((lbl, idx) => (
              <button
                key={lbl}
                type="button"
                onClick={() => setScene(idx)}
                className="flex-1 group flex flex-col gap-1 cursor-pointer"
                title={lbl}
              >
                <div className="h-1.5 w-full rounded-full bg-[#E8D5DE] overflow-hidden">
                  <motion.div
                    className="h-full bg-[#64133D]"
                    initial={false}
                    animate={{ width: scene >= idx ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </button>
            ))}
          </div>

          <span className="text-[11px] font-bold text-[#64133D] min-w-[74px] text-right">
            {sceneLabels[scene]}
          </span>
        </div>
      )}

      {/* Invitation Card Canvas */}
      <motion.div
        layout
        className={`relative w-full ${
          compact ? 'max-w-[360px] p-3.5' : 'max-w-[430px] p-4 sm:p-5'
        } rounded-[30px] border-2 shadow-[0_20px_50px_-15px_rgba(100,19,61,0.18)] overflow-hidden transition-colors duration-300 ${theme.outer}`}
      >
        <ParticleStage mood={draft.mood} active={storyMode ? isPlaying : true} />

        {/* Subtle corners sparkles */}
        <SparkleStar className="absolute top-3 left-3 z-20" size={14} color="#F7CE46" delay={0.2} />
        <SparkleStar className="absolute top-3 right-3 z-20" size={14} color="#F7CE46" delay={0.9} />

        <div
          className={`relative z-20 rounded-[22px] ${
            compact ? 'p-4' : 'p-5 sm:p-6'
          } flex flex-col items-center text-center transition-colors duration-300 ${theme.inner}`}
        >
          {/* Scene 0+ : Overline */}
          <motion.p
            key={draft.occasionHeader}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className={`text-[11px] sm:text-xs font-extrabold tracking-[0.16em] uppercase mb-3 ${theme.overline}`}
          >
            {draft.occasionHeader || template.defaultHeader}
          </motion.p>

          {/* Artwork Frame */}
          <motion.div
            animate={
              storyMode && scene === 1
                ? { scale: [0.97, 1.03, 1], y: [4, -3, 0] }
                : { scale: 1, y: 0 }
            }
            transition={{ duration: 0.7 }}
            className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-md border border-[#F3E5EB] mb-4 bg-white"
          >
            <img
              src={artworkSrc}
              alt={template.title}
              className="w-full h-full object-cover"
            />
            {showCharacterBadge && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-white/92 backdrop-blur-sm pl-1 pr-2.5 py-1 rounded-full shadow-md border border-[#F3D5E1]"
              >
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="text-[10px] font-bold text-[#64133D]">
                  {language === 'en' ? character.name : character.nameId}
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Display Recipient Name */}
          <AnimatePresence mode="wait">
            <motion.h3
              key={`${draft.recipientName}-${storyMode ? scene >= 1 : true}`}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45 }}
              className={`font-display font-bold ${
                compact ? 'text-2xl' : 'text-3xl sm:text-[32px]'
              } leading-tight mb-2 ${theme.title}`}
            >
              {draft.recipientName || template.defaultData.recipientName}
            </motion.h3>
          </AnimatePresence>

          {/* Personal Message */}
          <motion.p
            animate={{
              opacity: !storyMode || scene >= 2 ? 1 : 0.35,
              y: !storyMode || scene >= 2 ? 0 : 6,
            }}
            transition={{ duration: 0.45 }}
            className={`text-xs sm:text-sm leading-relaxed max-w-[310px] mb-5 ${theme.subtitle}`}
          >
            {draft.personalMessage || template.defaultData.personalMessage}
          </motion.p>

          {/* Event Details Box (Plum or Butter box matching Figma Preview) */}
          <motion.div
            animate={{
              opacity: !storyMode || scene >= 3 ? 1 : 0.4,
              scale: storyMode && scene === 3 ? [0.98, 1.02, 1] : 1,
            }}
            transition={{ duration: 0.5 }}
            className={`w-full rounded-2xl px-4 py-4 shadow-md transition-colors ${theme.detailsBox}`}
          >
            <div className="flex items-center justify-center gap-1.5 font-display font-bold text-base sm:text-lg">
              <Calendar className="w-4 h-4 opacity-80" />
              <span>{draft.eventDate || template.defaultData.eventDate}</span>
            </div>
            <div className={`mt-1 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold ${theme.detailsText}`}>
              <Clock className="w-3.5 h-3.5 opacity-85" />
              <span>{draft.eventTime || template.defaultData.eventTime}</span>
            </div>
            <div className="mt-2.5 pt-2.5 border-t border-current/15 flex items-center justify-center gap-1.5 text-xs opacity-90">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{draft.venue || template.defaultData.venue}</span>
            </div>
          </motion.div>

          {/* Signature Footer */}
          <div className={`mt-4 flex items-center gap-1.5 text-[11px] font-semibold ${theme.footer}`}>
            <Sparkles className="w-3 h-3" />
            <span>
              {language === 'en'
                ? 'With love, made personal by Kabaria!'
                : 'Penuh cinta, dibuat personal oleh Kabaria!'}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
