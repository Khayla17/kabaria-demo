import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import {
  CATEGORY_TEMPLATES,
  INITIAL_SAVED_DRAFTS,
} from './data/studioData';
import {
  CategoryId,
  CharacterStyle,
  DemoUser,
  InvitationDraft,
  Language,
  PageId,
  RsvpEntry,
} from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CategoriesPage } from './pages/CategoriesPage';
import { DetailPage } from './pages/DetailPage';
import { CustomizePage } from './pages/CustomizePage';
import { ConfirmationPage, PreviewPage } from './pages/PreviewAndConfirmPages';
import { GuestViewPage } from './pages/GuestViewPage';
import { CreationsPage } from './pages/CreationsPage';
import { AuthPages } from './pages/AuthPages';

function createDefaultDraft(category: CategoryId, characterId?: string): InvitationDraft {
  const tpl = CATEGORY_TEMPLATES[category];
  return {
    id: `draft-${category}-${Date.now()}`,
    category,
    characterId:
      characterId ||
      (category === 'birthday'
        ? 'party-plushies'
        : category === 'wedding'
          ? 'romantic-couple'
          : 'grad-trio'),
    occasionHeader: tpl.defaultHeader,
    ...tpl.defaultData,
    theme: category === 'wedding' ? 'blush' : 'butter',
    mood: tpl.defaultMood,
    updatedAt: new Date().toISOString(),
  };
}

const INITIAL_RSVPS: RsvpEntry[] = [
  {
    id: 'rsvp-1',
    invitationId: 'demo-birthday-alya',
    guestName: 'Bima & Maya',
    attendance: 'attending',
    guestsCount: 2,
    wish: "Happy 7th birthday Alya! Can't wait to celebrate with cake and balloons!",
    createdAt: '2026-12-02T10:00:00.000Z',
  },
  {
    id: 'rsvp-2',
    invitationId: 'demo-wedding-nadia-arga',
    guestName: 'Raka Pratama',
    attendance: 'attending',
    guestsCount: 2,
    wish: 'Wishing Nadia & Arga a lifetime of love, laughter, and beautiful memories.',
    createdAt: '2026-12-02T11:30:00.000Z',
  },
];

export function App() {
  const [history, setHistory] = useState<PageId[]>(['home']);
  const currentPage = history[history.length - 1];

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('kabaria_lang');
    return saved === 'id' ? 'id' : 'en';
  });

  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const raw = localStorage.getItem('kabaria_user');
      return raw ? (JSON.parse(raw) as DemoUser) : null;
    } catch {
      return null;
    }
  });

  const [creations, setCreations] = useState<InvitationDraft[]>(() => {
    try {
      const raw = localStorage.getItem('kabaria_creations');
      return raw ? (JSON.parse(raw) as InvitationDraft[]) : INITIAL_SAVED_DRAFTS;
    } catch {
      return INITIAL_SAVED_DRAFTS;
    }
  });

  const [rsvps, setRsvps] = useState<RsvpEntry[]>(() => {
    try {
      const raw = localStorage.getItem('kabaria_rsvps');
      return raw ? (JSON.parse(raw) as RsvpEntry[]) : INITIAL_RSVPS;
    } catch {
      return INITIAL_RSVPS;
    }
  });

  const [activeDraft, setActiveDraft] = useState<InvitationDraft>(() =>
    createDefaultDraft('birthday')
  );
  const [resetEmail, setResetEmail] = useState('hello@example.com');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('kabaria_lang', language);
  }, [language]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('kabaria_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('kabaria_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('kabaria_creations', JSON.stringify(creations));
  }, [creations]);

  useEffect(() => {
    localStorage.setItem('kabaria_rsvps', JSON.stringify(rsvps));
  }, [rsvps]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const navigate = (page: PageId) => {
    setHistory((prev) => (prev[prev.length - 1] === page ? prev : [...prev, page]));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category: CategoryId, target: 'detail' | 'customize' = 'detail') => {
    setActiveDraft((prev) => {
      if (prev.category === category) return prev;
      return createDefaultDraft(category);
    });
    navigate(target);
  };

  const handleSelectCharacter = (char: CharacterStyle, goToCustomize = false) => {
    setActiveDraft((prev) => {
      const shouldSwitchCategory = goToCustomize && prev.category !== char.recommendedCategory;
      const base = shouldSwitchCategory
        ? createDefaultDraft(char.recommendedCategory, char.id)
        : { ...prev, characterId: char.id };
      return base;
    });

    if (goToCustomize) {
      navigate('customize');
    } else {
      showToast(
        language === 'en'
          ? `Character "${char.name}" selected!`
          : `Karakter "${char.nameId}" dipilih!`
      );
    }
  };

  const handleUpdateDraft = (patch: Partial<InvitationDraft>) => {
    setActiveDraft((prev) => ({
      ...prev,
      ...patch,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleResetDraft = () => {
    setActiveDraft((prev) => createDefaultDraft(prev.category, prev.characterId));
    showToast(
      language === 'en' ? 'Reset to studio sample details' : 'Dikembalikan ke contoh studio'
    );
  };

  const handleFinishCreation = () => {
    setCreations((prev) => {
      const exists = prev.some((c) => c.id === activeDraft.id);
      if (exists) {
        return prev.map((c) => (c.id === activeDraft.id ? activeDraft : c));
      }
      return [activeDraft, ...prev];
    });
    navigate('confirmation');
  };

  const handleOpenSavedDraft = (draft: InvitationDraft, target: PageId) => {
    setActiveDraft(draft);
    navigate(target);
  };

  const handleDeleteSavedDraft = (id: string) => {
    setCreations((prev) => prev.filter((item) => item.id !== id));
    showToast(language === 'en' ? 'Invitation removed' : 'Undangan dihapus');
  };

  const handleAddRsvp = (entry: Omit<RsvpEntry, 'id' | 'createdAt'>) => {
    const newEntry: RsvpEntry = {
      ...entry,
      id: `rsvp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setRsvps((prev) => [newEntry, ...prev]);
  };

  const handleAuthSuccess = (loggedUser: DemoUser) => {
    setUser(loggedUser);
    showToast(
      language === 'en'
        ? `Welcome to Kabaria!, ${loggedUser.username}!`
        : `Selamat datang di Kabaria!, ${loggedUser.username}!`
    );
    navigate('home');
  };

  const handleLogout = () => {
    setUser(null);
    showToast(language === 'en' ? 'Signed out cleanly' : 'Berhasil keluar');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDFB]">
      <Navbar
        currentPage={currentPage}
        navigate={navigate}
        goBack={goBack}
        canGoBack={history.length > 1}
        language={language}
        toggleLanguage={() => {
          const next = language === 'en' ? 'id' : 'en';
          setLanguage(next);
          showToast(next === 'id' ? 'Bahasa diubah ke Indonesia' : 'Language switched to English');
        }}
        user={user}
        onLogout={handleLogout}
        savedCount={creations.length}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {currentPage === 'home' && (
              <HomePage
                language={language}
                navigate={navigate}
                selectedCharacterId={activeDraft.characterId}
                onSelectCharacter={handleSelectCharacter}
                onSelectCategory={handleSelectCategory}
              />
            )}

            {currentPage === 'categories' && (
              <CategoriesPage
                language={language}
                onSelectCategory={handleSelectCategory}
              />
            )}

            {currentPage === 'detail' && (
              <DetailPage
                category={activeDraft.category}
                draft={activeDraft}
                language={language}
                onUpdateDraft={handleUpdateDraft}
                navigate={navigate}
              />
            )}

            {currentPage === 'customize' && (
              <CustomizePage
                draft={activeDraft}
                language={language}
                onUpdateDraft={handleUpdateDraft}
                onResetDraft={handleResetDraft}
                navigate={navigate}
              />
            )}

            {currentPage === 'preview' && (
              <PreviewPage
                draft={activeDraft}
                language={language}
                navigate={navigate}
                onFinishCreation={handleFinishCreation}
              />
            )}

            {currentPage === 'confirmation' && (
              <ConfirmationPage
                draft={activeDraft}
                language={language}
                navigate={navigate}
                onCreateAnother={() => {
                  setActiveDraft(createDefaultDraft(activeDraft.category));
                  navigate('categories');
                }}
              />
            )}

            {currentPage === 'guest' && (
              <GuestViewPage
                draft={activeDraft}
                language={language}
                rsvps={rsvps}
                onAddRsvp={handleAddRsvp}
                navigate={navigate}
              />
            )}

            {currentPage === 'creations' && (
              <CreationsPage
                creations={creations}
                language={language}
                onOpenDraft={handleOpenSavedDraft}
                onDeleteDraft={handleDeleteSavedDraft}
                navigate={navigate}
              />
            )}

            {(currentPage === 'login' ||
              currentPage === 'signup' ||
              currentPage === 'forgot-password' ||
              currentPage === 'email-sent') && (
              <AuthPages
                mode={currentPage}
                language={language}
                resetEmail={resetEmail}
                onSetResetEmail={setResetEmail}
                onAuthSuccess={handleAuthSuccess}
                navigate={navigate}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer language={language} navigate={navigate} />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-full bg-[#4D0C2D] text-[#FDE588] text-xs font-bold shadow-xl border border-[#FDE588]/30 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
