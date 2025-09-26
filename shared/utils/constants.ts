// Shared constants between mobile and watch apps

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  MEETINGS: {
    LIST: '/meetings',
    CREATE: '/meetings',
    GET: (id: string) => `/meetings/${id}`,
    UPDATE: (id: string) => `/meetings/${id}`,
    DELETE: (id: string) => `/meetings/${id}`,
    START_RECORDING: (id: string) => `/meetings/${id}/start-recording`,
    STOP_RECORDING: (id: string) => `/meetings/${id}/stop-recording`,
    ADD_BOOKMARK: (id: string) => `/meetings/${id}/bookmarks`,
    ADD_HIGHLIGHT: (id: string) => `/meetings/${id}/highlights`,
  },
  AI: {
    VOICE_QUERY: '/ai/voice-query',
    TRANSCRIBE: '/ai/transcribe',
    SPEECH: '/ai/speech',
    MEETING_SUMMARY: '/ai/meeting-summary',
    CALENDAR_SUGGESTIONS: '/ai/calendar-suggestions',
    WAKE_WORD: '/ai/wake-word',
  },
  CALENDAR: {
    EVENTS: '/calendar/events',
    CREATE_EVENT: '/calendar/events',
    UPDATE_EVENT: (id: string) => `/calendar/events/${id}`,
    DELETE_EVENT: (id: string) => `/calendar/events/${id}`,
    INTEGRATIONS: '/calendar/integrations',
  },
  USER: {
    DASHBOARD: '/user/dashboard',
    PREFERENCES: '/user/preferences',
  },
} as const;

export const WEBSOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  JOIN_USER_ROOM: 'join-user-room',
  MEETING_STARTED: 'meeting-started',
  MEETING_STOPPED: 'meeting-stopped',
  TRANSCRIPTION_CHUNK: 'transcription-chunk',
  VOICE_COMMAND: 'voice-command',
  AI_MESSAGE: 'ai-message',
  CALENDAR_UPDATE: 'calendar-update',
  MEETING_STATUS_CHANGED: 'meeting-status-changed',
  TRANSCRIPTION_UPDATE: 'transcription-update',
  VOICE_RESPONSE: 'voice-response',
  CALENDAR_EVENT_UPDATED: 'calendar-event-updated',
  SYSTEM_UPDATE: 'system-update',
} as const;

export const VOICE_SETTINGS = {
  WAKE_WORDS: ['Hey Assistant', 'OK Assistant', 'Hey Watch'],
  VOICES: ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'],
  LANGUAGES: [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh', name: 'Chinese' },
  ],
  SPEECH_RATE: {
    MIN: 0.5,
    MAX: 2.0,
    DEFAULT: 0.8,
  },
  SPEECH_PITCH: {
    MIN: 0.5,
    MAX: 2.0,
    DEFAULT: 1.0,
  },
} as const;

export const MEETING_SETTINGS = {
  MAX_DURATION: 1800000, // 30 minutes in milliseconds
  TRANSCRIPTION_LANGUAGE: 'en',
  AUTO_SAVE_INTERVAL: 30000, // 30 seconds
  BOOKMARK_TYPES: ['general', 'decision', 'action', 'question'],
  HIGHLIGHT_TYPES: ['decision', 'action', 'important', 'question'],
  RECORDING_QUALITY: {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high',
  },
} as const;

export const CALENDAR_PROVIDERS = {
  GOOGLE: 'google',
  OUTLOOK: 'outlook',
  APPLE: 'apple',
} as const;

export const NOTIFICATION_TYPES = {
  MEETING_REMINDER: 'meeting_reminder',
  AI_INSIGHT: 'ai_insight',
  CALENDAR_SYNC: 'calendar_sync',
  VOICE_COMMAND: 'voice_command',
  MEETING_COMPLETE: 'meeting_complete',
} as const;

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto',
} as const;

export const FONT_SIZES = {
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
} as const;

export const PRIORITIES = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export const STATUSES = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export const MESSAGE_TYPES = {
  TEXT: 'text',
  VOICE: 'voice',
  IMAGE: 'image',
  FILE: 'file',
} as const;

export const ROLES = {
  USER: 'user',
  ASSISTANT: 'assistant',
  SYSTEM: 'system',
} as const;

export const CONVERSATION_TYPES = {
  VOICE: 'voice',
  TEXT: 'text',
  MEETING_QUESTION: 'meeting_question',
} as const;

export const DEFAULT_PREFERENCES: UserPreferences = {
  voice: {
    wakeWord: 'Hey Assistant',
    voice: 'alloy',
    speed: 0.8,
    language: 'en',
  },
  notifications: {
    meetingReminders: true,
    aiInsights: true,
    calendarSync: true,
  },
  privacy: {
    dataRetention: 30,
    shareAnalytics: false,
  },
  appearance: {
    theme: 'auto',
    fontSize: 'medium',
  },
};

export const API_TIMEOUTS = {
  DEFAULT: 10000, // 10 seconds
  UPLOAD: 30000, // 30 seconds
  VOICE: 15000, // 15 seconds
} as const;

export const FILE_LIMITS = {
  MAX_AUDIO_SIZE: 50 * 1024 * 1024, // 50MB
  MAX_IMAGE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_VIDEO_SIZE: 100 * 1024 * 1024, // 100MB
} as const;

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

export const HAPTIC_FEEDBACK = {
  LIGHT: 'light',
  MEDIUM: 'medium',
  HEAVY: 'heavy',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
} as const;

export const ANIMATION_DURATIONS = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
} as const;

export const COLORS = {
  PRIMARY: '#007AFF',
  SECONDARY: '#5856D6',
  SUCCESS: '#34C759',
  WARNING: '#FF9500',
  ERROR: '#FF3B30',
  INFO: '#5AC8FA',
  LIGHT: {
    BACKGROUND: '#FFFFFF',
    SURFACE: '#F2F2F7',
    TEXT: '#000000',
    TEXT_SECONDARY: '#6D6D70',
    BORDER: '#C6C6C8',
  },
  DARK: {
    BACKGROUND: '#000000',
    SURFACE: '#1C1C1E',
    TEXT: '#FFFFFF',
    TEXT_SECONDARY: '#8E8E93',
    BORDER: '#38383A',
  },
} as const;
