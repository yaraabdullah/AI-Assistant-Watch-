export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  MeetingDetail: { meetingId: string };
  Settings: undefined;
};

export type TabParamList = {
  Home: undefined;
  Meetings: undefined;
  Calendar: undefined;
  VoiceCopilot: undefined;
  Library: undefined;
};

export type User = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  timezone: string;
  preferences?: any;
};

export type Meeting = {
  id: string;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  duration: number;
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  participants: string[];
  location?: string;
  meetingUrl?: string;
  isRecorded: boolean;
  recordingUrl?: string;
  transcript?: string;
  summary?: string;
  decisions: any[];
  actionItems: any[];
  glossary: any[];
  bookmarks: any[];
  highlights: any[];
  metadata: any;
  createdAt: string;
  updatedAt: string;
};

export type Conversation = {
  id: string;
  title: string;
  type: 'voice' | 'text' | 'meeting_question';
  context: any;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type Message = {
  id: string;
  content: string;
  role: 'user' | 'assistant' | 'system';
  messageType: 'text' | 'voice' | 'image' | 'file';
  metadata: any;
  createdAt: string;
};

export type DashboardData = {
  date: string;
  meetings: Meeting[];
  reminders: any[];
  weather: {
    temperature: number;
    condition: string;
    location: string;
  };
  goldPrice: {
    price: number;
    change: number;
    changePercent: number;
  };
  aiNews: Array<{
    title: string;
    summary: string;
    source: string;
    publishedAt: string;
  }>;
  quickActions: Array<{
    id: string;
    title: string;
    icon: string;
  }>;
};
