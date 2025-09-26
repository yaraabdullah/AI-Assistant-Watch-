import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Meeting, DashboardData, Conversation, Message } from '../types/navigation';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';

class ApiService {
  private api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
  });

  constructor() {
    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add auth token
    this.api.interceptors.request.use(
      async (config) => {
        const token = await AsyncStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle errors
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          await AsyncStorage.removeItem('authToken');
          // You might want to redirect to login here
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async login(email: string, password: string) {
    const response = await this.api.post('/auth/login', { email, password });
    return response.data.data;
  }

  async register(email: string, password: string, firstName: string, lastName: string) {
    const response = await this.api.post('/auth/register', {
      email,
      password,
      firstName,
      lastName,
    });
    return response.data.data;
  }

  async getProfile(): Promise<User> {
    const response = await this.api.get('/auth/profile');
    return response.data.data;
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.api.put('/auth/profile', data);
    return response.data.data;
  }

  // Meeting endpoints
  async getMeetings(params?: {
    page?: number;
    limit?: number;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<{ meetings: Meeting[]; pagination: any }> {
    const response = await this.api.get('/meetings', { params });
    return response.data.data;
  }

  async getMeeting(id: string): Promise<Meeting> {
    const response = await this.api.get(`/meetings/${id}`);
    return response.data.data;
  }

  async createMeeting(data: Partial<Meeting>): Promise<Meeting> {
    const response = await this.api.post('/meetings', data);
    return response.data.data;
  }

  async updateMeeting(id: string, data: Partial<Meeting>): Promise<Meeting> {
    const response = await this.api.put(`/meetings/${id}`, data);
    return response.data.data;
  }

  async deleteMeeting(id: string): Promise<void> {
    await this.api.delete(`/meetings/${id}`);
  }

  async startMeetingRecording(id: string): Promise<any> {
    const response = await this.api.post(`/meetings/${id}/start-recording`);
    return response.data.data;
  }

  async stopMeetingRecording(id: string, transcript?: string, participants?: string[]): Promise<any> {
    const response = await this.api.post(`/meetings/${id}/stop-recording`, {
      transcript,
      participants,
    });
    return response.data.data;
  }

  async addBookmark(meetingId: string, timestamp: number, note: string, type: string = 'general'): Promise<any> {
    const response = await this.api.post(`/meetings/${meetingId}/bookmarks`, {
      timestamp,
      note,
      type,
    });
    return response.data.data;
  }

  async addHighlight(meetingId: string, text: string, timestamp: number, type: string = 'decision'): Promise<any> {
    const response = await this.api.post(`/meetings/${meetingId}/highlights`, {
      text,
      timestamp,
      type,
    });
    return response.data.data;
  }

  // AI endpoints
  async sendVoiceQuery(query: string, context?: any): Promise<any> {
    const response = await this.api.post('/ai/voice-query', { query, context });
    return response.data.data;
  }

  async transcribeAudio(audioUri: string, language: string = 'en'): Promise<any> {
    const formData = new FormData();
    formData.append('audio', {
      uri: audioUri,
      type: 'audio/m4a',
      name: 'audio.m4a',
    } as any);
    formData.append('language', language);

    const response = await this.api.post('/ai/transcribe', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data.data;
  }

  async generateSpeech(text: string, voice: string = 'alloy'): Promise<string> {
    const response = await this.api.post('/ai/speech', { text, voice }, {
      responseType: 'blob',
    });
    
    // Convert blob to base64 for React Native
    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(response.data);
    });
  }

  async generateMeetingSummary(transcript: string, participants: string[] = []): Promise<any> {
    const response = await this.api.post('/ai/meeting-summary', { transcript, participants });
    return response.data.data;
  }

  // Calendar endpoints
  async getCalendarEvents(params?: {
    startDate?: string;
    endDate?: string;
    calendarId?: string;
  }): Promise<any[]> {
    const response = await this.api.get('/calendar/events', { params });
    return response.data.data;
  }

  async createCalendarEvent(data: any): Promise<any> {
    const response = await this.api.post('/calendar/events', data);
    return response.data.data;
  }

  async updateCalendarEvent(id: string, data: any): Promise<any> {
    const response = await this.api.put(`/calendar/events/${id}`, data);
    return response.data.data;
  }

  async deleteCalendarEvent(id: string): Promise<void> {
    await this.api.delete(`/calendar/events/${id}`);
  }

  // User endpoints
  async getDashboard(date?: string): Promise<DashboardData> {
    const response = await this.api.get('/user/dashboard', {
      params: { date },
    });
    return response.data.data;
  }

  async getPreferences(): Promise<any> {
    const response = await this.api.get('/user/preferences');
    return response.data.data;
  }

  async updatePreferences(preferences: any): Promise<any> {
    const response = await this.api.put('/user/preferences', preferences);
    return response.data.data;
  }
}

export const apiService = new ApiService();
