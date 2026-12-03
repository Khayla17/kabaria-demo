export type PageId =
  | 'home'
  | 'categories'
  | 'detail'
  | 'customize'
  | 'preview'
  | 'confirmation'
  | 'guest'
  | 'creations'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'email-sent';

export type CategoryId = 'birthday' | 'wedding' | 'graduation';

export type Language = 'en' | 'id';

export type CardThemeId = 'butter' | 'plum' | 'blush';

export type MotionMood = 'sparkles' | 'petals' | 'confetti';

export interface CharacterStyle {
  id: string;
  name: string;
  nameId: string;
  subtitle: string;
  subtitleId: string;
  image: string;
  objectPosition?: string;
  imageScale?: string;
  recommendedCategory: CategoryId;
  tags: string[];
  aspect: 'square' | 'tall' | 'wide';
  accentColor: string;
}

export interface CategoryTemplate {
  id: CategoryId;
  title: string;
  titleId: string;
  badge: string;
  shortDesc: string;
  shortDescId: string;
  editorialTitle: string;
  editorialTitleId: string;
  editorialSubtitle: string;
  editorialSubtitleId: string;
  image: string;
  defaultHeader: string;
  defaultHeaderId: string;
  nameFieldLabel: string;
  nameFieldLabelId: string;
  defaultData: {
    recipientName: string;
    eventDate: string;
    eventTime: string;
    venue: string;
    personalMessage: string;
  };
  defaultMood: MotionMood;
  durationLabel: string;
}

export interface InvitationDraft {
  id: string;
  category: CategoryId;
  characterId: string;
  occasionHeader: string;
  recipientName: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  personalMessage: string;
  theme: CardThemeId;
  mood: MotionMood;
  updatedAt: string;
}

export interface RsvpEntry {
  id: string;
  invitationId: string;
  guestName: string;
  attendance: 'attending' | 'maybe' | 'unable';
  guestsCount: number;
  wish: string;
  createdAt: string;
}

export interface DemoUser {
  username: string;
  email: string;
  avatarInitials: string;
}
