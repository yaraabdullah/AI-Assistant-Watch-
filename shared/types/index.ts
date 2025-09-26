// Shared types between mobile and watch apps

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  timezone: string;
  preferences?: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  voice: {
    wakeWord: string;
    voice: string;
    speed: number;
    language: string;
  };
  notifications: {
    meetingReminders: boolean;
    aiInsights: boolean;
    calendarSync: boolean;
  };
  privacy: {
    dataRetention: number; // days
    shareAnalytics: boolean;
  };
  appearance: {
    theme: 'light' | 'dark' | 'auto';
    fontSize: 'small' | 'medium' | 'large';
  };
}

export interface Meeting {
  id: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  participants: string[];
  location?: string;
  meetingUrl?: string;
  isRecorded: boolean;
  recordingUrl?: string;
  transcript?: string;
  summary?: string;
  decisions: Decision[];
  actionItems: ActionItem[];
  glossary: GlossaryItem[];
  bookmarks: Bookmark[];
  highlights: Highlight[];
  metadata: Record<string, any>;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Decision {
  id: string;
  text: string;
  timestamp: number; // seconds from start
  participants: string[];
  confidence: number;
}

export interface ActionItem {
  id: string;
  text: string;
  assignee?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'completed';
  timestamp: number; // seconds from start
}

export interface GlossaryItem {
  term: string;
  definition: string;
  context: string;
  timestamp: number; // seconds from start
}

export interface Bookmark {
  id: string;
  timestamp: number; // seconds from start
  note: string;
  type: 'general' | 'decision' | 'action' | 'question';
  createdAt: string;
}

export interface Highlight {
  id: string;
  text: string;
  timestamp: number; // seconds from start
  type: 'decision' | 'action' | 'important' | 'question';
  createdAt: string;
}

export interface Conversation {
  id: string;
  title: string;
  type: 'voice' | 'text' | 'meeting_question';
  context: Record<string, any>;
  isActive: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  messageType: 'text' | 'voice' | 'image' | 'file';
  metadata: Record<string, any>;
  conversationId: string;
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  allDay: boolean;
  location?: string;
  attendees: string[];
  description?: string;
  source: 'google' | 'outlook' | 'apple' | 'manual';
  externalId?: string;
}

export interface VoiceQuery {
  id: string;
  query: string;
  response: string;
  timestamp: string;
  type: 'question' | 'command' | 'translation' | 'meeting_question';
  confidence: number;
  language: string;
}

export interface DashboardData {
  date: string;
  meetings: Meeting[];
  reminders: Reminder[];
  weather: WeatherData;
  goldPrice: GoldPriceData;
  aiNews: NewsItem[];
  quickActions: QuickAction[];
}

export interface WeatherData {
  temperature: number;
  condition: string;
  location: string;
  humidity?: number;
  windSpeed?: number;
  icon?: string;
}

export interface GoldPriceData {
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  lastUpdated: string;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  url?: string;
  category: 'ai' | 'tech' | 'business' | 'general';
}

export interface QuickAction {
  id: string;
  title: string;
  icon: string;
  action: string;
  color?: string;
}

export interface Reminder {
  id: string;
  title: string;
  description?: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  isCompleted: boolean;
  category?: string;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

// WebSocket event types
export interface WebSocketEvent {
  type: string;
  data: any;
  timestamp: string;
}

export interface MeetingStatusEvent extends WebSocketEvent {
  type: 'meeting-status-changed';
  data: {
    meetingId: string;
    status: 'started' | 'stopped' | 'paused' | 'resumed';
    timestamp: string;
  };
}

export interface TranscriptionEvent extends WebSocketEvent {
  type: 'transcription-update';
  data: {
    meetingId: string;
    chunk: string;
    timestamp: string;
  };
}

export interface VoiceResponseEvent extends WebSocketEvent {
  type: 'voice-response';
  data: {
    command: string;
    response: string;
    timestamp: string;
  };
}

export interface CalendarUpdateEvent extends WebSocketEvent {
  type: 'calendar-event-updated';
  data: {
    event: CalendarEvent;
    timestamp: string;
  };
}
