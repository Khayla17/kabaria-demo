import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  CalendarPlus,
  CheckCircle2,
  Heart,
  MailOpen,
  MessageCircleHeart,
  Send,
  Sparkles,
} from 'lucide-react';
import { InvitationDraft, Language, PageId, RsvpEntry } from '../types';
import { InvitationCard } from '../components/InvitationCard';
import { GoldenRings, SparkleStar } from '../components/KabariaArt';

interface GuestViewPageProps {
  draft: InvitationDraft;
  language: Language;
  rsvps: RsvpEntry[];
  onAddRsvp: (entry: Omit<RsvpEntry, 'id' | 'createdAt'>) => void;
  navigate: (page: PageId) => void;
}

export const GuestViewPage: React.FC<GuestViewPageProps> = ({
  draft,
  language,
  rsvps,
  onAddRsvp,
  navigate,
}) => {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'maybe' | 'unable'>('attending');
  const [guestsCount, setGuestsCount] = useState(1);
  const [wish, setWish] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const invitationRsvps = rsvps.filter((r) => r.invitationId === draft.id);

  const handleDownloadIcs = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Kabaria Creative Studio//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${draft.occasionHeader} - ${draft.recipientName}`,
      `DESCRIPTION:${draft.personalMessage}`,
      `LOCATION:${draft.venue}`,
      'DTSTART:20261220T080000Z',
      'DTEND:20261220T110000Z',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kabaria-${draft.recipientName.toLowerCase().replace(/\s+/g, '-')}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    onAddRsvp({
      invitationId: draft.id,
      guestName: guestName.trim(),
      attendance,
      guestsCount,
      wish: wish.trim() || 'Wishing you a wonderful celebration!',
    });
    setGuestName('');
    setWish('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="py-7 sm:py-10 min-h-[calc(100vh-140px)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => navigate('preview')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#64133D] hover:text-[#4D0C2D] group cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>{language === 'en' ? 'Back to Studio Preview' : 'Kembali ke Pratinjau'}</span>
          </button>

          {envelopeOpened && (
            <button
              type="button"
              onClick={() => setEnvelopeOpened(false)}
              className="px-3.5 py-1.5 rounded-full bg-[#FDF4F7] border border-[#EFD7E2] text-xs font-bold text-[#64133D] cursor-pointer"
            >
              {language === 'en' ? 'Replay Envelope' : 'Tutup Amplop'}
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {!envelopeOpened ? (
            /* SEALED WAX-SEAL ENVELOPE COVER */
            <motion.div
              key="envelope-closed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 1.04 }}
              transition={{ duration: 0.5 }}
              className="max-w-lg mx-auto my-6"
            >
              <div className="relative kabaria-grunge-plum rounded-[36px] p-8 sm:p-12 text-center text-white shadow-[0_30px_70px_-15px_rgba(77,12,45,0.5)] overflow-hidden border-4 border-[#FDE588]/65">
                <GoldenRings className="absolute -top-12 -right-12 w-72 h-52 opacity-50" />
                <SparkleStar className="absolute top-8 left-8" color="#FDE588" size={20} />
                <SparkleStar className="absolute bottom-8 right-8" color="#FDE588" size={18} delay={0.6} />

                <div className="relative z-10 flex flex-col items-center">
                  <span className="px-3.5 py-1 rounded-full bg-white/15 border border-white/20 text-[#FDE588] text-[11px] font-extrabold tracking-[0.18em] uppercase mb-5">
                    {language === 'en' ? 'PERSONAL INVITATION' : 'UNDANGAN SPESIAL'}
                  </span>

                  <p className="text-xs uppercase tracking-[0.16em] text-white/80 font-semibold mb-2">
                    {draft.occasionHeader}
                  </p>

                  <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#FDE588] mb-3">
                    {draft.recipientName}
                  </h1>

                  <p className="text-sm text-white/85 max-w-xs mb-8">
                    {language === 'en'
                      ? 'You have received an animated digital invitation crafted with Kabaria!'
                      : 'Anda menerima undangan digital animasi spesial dari Kabaria!'}
                  </p>

                  {/* Interactive Wax Seal Button */}
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' } }}
                    onClick={() => setEnvelopeOpened(true)}
                    className="btn-shimmer px-8 py-4 rounded-full bg-[#FDE588] text-[#4D0C2D] font-bold text-base shadow-[0_14px_35px_rgba(253,229,136,0.45)] flex items-center gap-2.5 cursor-pointer"
                  >
                    <MailOpen className="w-5 h-5" />
                    <span>
                      {language === 'en' ? 'Open Invitation' : 'Buka Undangan'}
                    </span>
                  </motion.button>

                  <p className="mt-5 text-[11px] text-white/65">
                    {draft.eventDate} • {draft.venue}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            /* OPENED GUEST EXPERIENCE: ANIMATED CARD + RSVP & WISHES */
            <motion.div
              key="envelope-opened"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-6 flex flex-col items-center">
                <InvitationCard draft={draft} language={language} storyMode />

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="mt-4 px-5 py-2.5 rounded-full bg-[#FDF4F7] hover:bg-[#F5E0EA] border border-[#EFD7E2] text-[#64133D] font-bold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>
                    {language === 'en'
                      ? 'Add to Calendar (.ics)'
                      : 'Simpan ke Kalender (.ics)'}
                  </span>
                </button>
              </div>

              {/* RSVP & Guestbook Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-white rounded-[30px] p-6 sm:p-7 border border-[#EFD7E2] shadow-sm">
                  <div className="flex items-center gap-2 text-[#64133D] mb-1">
                    <Sparkles className="w-4 h-4 text-[#F7CE46]" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      RSVP & Wishes
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[#4D0C2D] mb-4">
                    {language === 'en'
                      ? 'Confirm Your Attendance'
                      : 'Konfirmasi Kehadiran'}
                  </h2>

                  {submitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {language === 'en'
                          ? 'Thank you! Your RSVP and warm wish have been posted below.'
                          : 'Terima kasih! Konfirmasi dan ucapan Anda telah ditambahkan.'}
                      </span>
                    </motion.div>
                  )}

                  <form onSubmit={handleRsvpSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#64133D] mb-1">
                        {language === 'en' ? 'Your Full Name' : 'Nama Lengkap'}
                      </label>
                      <input
                        required
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder={language === 'en' ? 'e.g. Rania Putri' : 'cth. Rania Putri'}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] text-sm focus:outline-none focus:border-[#64133D]"
                      />
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'attending', en: 'Attending', idLbl: 'Hadir' },
                          { id: 'maybe', en: 'Maybe', idLbl: 'Ragu-ragu' },
                          { id: 'unable', en: 'Unable', idLbl: 'Tidak Hadir' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAttendance(opt.id)}
                          className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            attendance === opt.id
                              ? 'bg-[#64133D] text-[#FDE588] border-[#64133D]'
                              : 'bg-[#FDF4F7] text-[#64133D] border-[#EFD7E2]'
                          }`}
                        >
                          {language === 'en' ? opt.en : opt.idLbl}
                        </button>
                      ))}
                    </div>

                    {attendance === 'attending' && (
                      <div>
                        <label className="block text-xs font-bold text-[#64133D] mb-1">
                          {language === 'en' ? 'Number of Guests' : 'Jumlah Tamu'}
                        </label>
                        <select
                          value={guestsCount}
                          onChange={(e) => setGuestsCount(Number(e.target.value))}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] text-sm bg-white focus:outline-none focus:border-[#64133D]"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n} {language === 'en' ? (n === 1 ? 'Guest' : 'Guests') : 'Orang'}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-[#64133D] mb-1">
                        {language === 'en' ? 'Send a Warm Wish' : 'Tulis Ucapan & Doa'}
                      </label>
                      <textarea
                        rows={2}
                        value={wish}
                        onChange={(e) => setWish(e.target.value)}
                        placeholder={
                          language === 'en'
                            ? 'Write a sweet message for the host...'
                            : 'Tulis pesan hangat untuk tuan rumah...'
                        }
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#E6CED9] text-sm focus:outline-none focus:border-[#64133D]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-shimmer w-full py-3.5 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{language === 'en' ? 'Send RSVP' : 'Kirim Konfirmasi'}</span>
                    </button>
                  </form>
                </div>

                {/* Wishes Wall */}
                <div className="bg-[#FDF4F7] rounded-[28px] p-5 sm:p-6 border border-[#EFD7E2]">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display font-bold text-lg text-[#4D0C2D] flex items-center gap-2">
                      <MessageCircleHeart className="w-4 h-4 text-[#64133D]" />
                      <span>
                        {language === 'en' ? 'Guest Wishes' : 'Ucapan Tamu'} (
                        {invitationRsvps.length})
                      </span>
                    </h3>
                  </div>

                  {invitationRsvps.length === 0 ? (
                    <p className="text-xs text-[#7D5E6D]">
                      {language === 'en'
                        ? 'Be the first to leave a warm wish!'
                        : 'Jadilah yang pertama mengirim ucapan!'}
                    </p>
                  ) : (
                    <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                      {invitationRsvps.map((entry) => (
                        <div
                          key={entry.id}
                          className="bg-white rounded-2xl p-3.5 border border-[#F0DCE5]"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-bold text-xs text-[#4D0C2D] flex items-center gap-1.5">
                              <Heart className="w-3 h-3 text-[#D64D87] fill-current" />
                              {entry.guestName}
                            </span>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FFF5D6] text-[#64133D] capitalize">
                              {entry.attendance}
                            </span>
                          </div>
                          <p className="text-xs text-[#6E4D5D] leading-relaxed">{entry.wish}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
