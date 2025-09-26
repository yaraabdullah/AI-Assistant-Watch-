export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  timezone: string;
};

export type Meeting = {
  id: string;
  title: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  isRecording: boolean;
  transcript?: string;
  summary?: string;
  bookmarks: Array<{
    id: string;
    timestamp: number;
    note: string;
  }>;
  highlights: Array<{
    id: string;
    timestamp: number;
    text: string;
  }>;
};

export type VoiceQuery = {
  id: string;
  query: string;
  response: string;
  timestamp: Date;
  type: 'question' | 'command' | 'translation';
};

export type QuickAction = {
  id: string;
  title: string;
  icon: string;
  action: () => void;
};
