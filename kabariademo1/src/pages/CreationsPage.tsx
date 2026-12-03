import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Edit3, Eye, MailOpen, MapPin, Plus, Trash2 } from 'lucide-react';
import { CATEGORY_TEMPLATES } from '../data/studioData';
import { InvitationDraft, Language, PageId } from '../types';

interface CreationsPageProps {
  creations: InvitationDraft[];
  language: Language;
  onOpenDraft: (draft: InvitationDraft, target: PageId) => void;
  onDeleteDraft: (id: string) => void;
  navigate: (page: PageId) => void;
}

export const CreationsPage: React.FC<CreationsPageProps> = ({
  creations,
  language,
  onOpenDraft,
  onDeleteDraft,
  navigate,
}) => {
  return (
    <div className="py-8 sm:py-12 min-h-[calc(100vh-140px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#8C285B]">
              Kabaria! Studio Library
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#4D0C2D] mt-1">
              {language === 'en' ? 'My Saved Invitations' : 'Koleksi Undangan Saya'}
            </h1>
            <p className="text-sm text-[#6E4D5D] mt-1">
              {language === 'en'
                ? 'Manage your customized invitation drafts, replay animations, or open guest envelope view.'
                : 'Kelola draf undangan Anda, putar ulang animasi, atau buka tampilan amplop tamu.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('categories')}
            className="btn-shimmer px-5 py-3 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm inline-flex items-center gap-2 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{language === 'en' ? 'New Invitation' : 'Buat Undangan Baru'}</span>
          </button>
        </div>

        {creations.length === 0 ? (
          <div className="rounded-[32px] border-2 border-dashed border-[#E8D2DC] bg-[#FDF4F7] p-12 text-center">
            <h2 className="font-display font-bold text-2xl text-[#4D0C2D]">
              {language === 'en' ? 'No saved invitations yet' : 'Belum ada undangan tersimpan'}
            </h2>
            <p className="text-sm text-[#6E4D5D] mt-1 mb-5">
              {language === 'en'
                ? 'Pick a collection and personalize your first animated card.'
                : 'Pilih koleksi dan mulai personalisasi undangan pertama Anda.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('categories')}
              className="px-6 py-3 rounded-full bg-[#64133D] text-[#FDE588] font-bold text-sm cursor-pointer"
            >
              {language === 'en' ? 'Browse Categories' : 'Lihat Kategori'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {creations.map((item, idx) => {
              const template = CATEGORY_TEMPLATES[item.category];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="bg-white rounded-[28px] border border-[#EFD7E2] p-4 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-3.5 bg-[#FFF9E2]">
                      <img
                        src={template.image}
                        alt={item.recipientName}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-[#64133D]/90 text-[#FDE588] text-[10px] font-extrabold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>

                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8C285B]">
                      {item.occasionHeader}
                    </p>
                    <h3 className="font-display font-bold text-xl text-[#4D0C2D] mt-0.5 truncate">
                      {item.recipientName}
                    </h3>
                    <p className="text-xs text-[#6E4D5D] line-clamp-2 mt-1 mb-3">
                      {item.personalMessage}
                    </p>

                    <div className="space-y-1 text-xs text-[#7D5E6D] mb-4">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#64133D]" />
                        <span>
                          {item.eventDate} • {item.eventTime}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#64133D] shrink-0" />
                        <span className="truncate">{item.venue}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F3E2EA] flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDraft(item, 'customize')}
                      className="flex-1 py-2 rounded-full bg-[#FDF4F7] hover:bg-[#F5E0EA] text-[#64133D] text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Edit' : 'Ubah'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDraft(item, 'preview')}
                      className="flex-1 py-2 rounded-full bg-[#64133D] hover:bg-[#4D0C2D] text-[#FDE588] text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{language === 'en' ? 'Play' : 'Putar'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDraft(item, 'guest')}
                      title={language === 'en' ? 'Guest Envelope View' : 'Tampilan Amplop'}
                      className="p-2 rounded-full bg-[#FFF5D6] text-[#64133D] hover:bg-[#FDE588] cursor-pointer"
                    >
                      <MailOpen className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteDraft(item.id)}
                      title={language === 'en' ? 'Delete' : 'Hapus'}
                      className="p-2 rounded-full bg-[#FDF4F7] text-[#9E5272] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
