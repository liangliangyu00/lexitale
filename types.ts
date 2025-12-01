export interface Word {
  id: string;
  term: string;
  phonetic: string;
  definition: string; // English
  translation: string; // Chinese
  example: string;
  exampleTranslation: string;
}

export type StoryFormat = 'narrative' | 'chat' | 'email' | 'journal';

export interface Story {
  id: string;
  title: string;
  content: string; 
  format: StoryFormat; // To style the view (e.g. bubbles for chat, box for email)
  isUnlocked: boolean;
  isRead: boolean;
}

export interface Unit {
  id: number;
  title: string;
  description: string;
  status: 'locked' | 'active' | 'completed';
  words: Word[];
  stories: Story[];
  progress: number; // 0-100
}

export interface AppState {
  currentView: 'dashboard' | 'unit' | 'story';
  activeUnitId: number | null;
  activeStoryId: string | null;
  units: Unit[];
  userApiKey: string | null;
}
