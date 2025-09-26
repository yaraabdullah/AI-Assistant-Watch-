# AI Assistant Watch & Companion App

A voice-first wearable AI assistant that records meetings, answers questions, and manages your schedule through a smartwatch connected to a mobile companion app.

## 🌟 Features

### ⌚ Watch App
- **Voice Assistant**: Ask questions, get definitions, translations, and real-time information
- **Meeting Mode**: Record and transcribe meetings with real-time AI assistance
- **Smart Scheduling**: Voice commands for calendar management
- **Quick Controls**: Bookmark moments, save highlights, and manage recordings

### 📱 Mobile App
- **Home Dashboard**: Daily brief, quick actions, and AI news
- **Meetings Hub**: View transcripts, summaries, decisions, and action items
- **Calendar Integration**: Sync with Google/Outlook calendars
- **Voice Copilot**: Advanced AI chat interface
- **Library**: Archive and search all your data

## 🚀 Quick Start

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```

2. **Set up environment variables**:
   - Copy `.env.example` to `.env` in each directory
   - Add your API keys (OpenAI, Google Calendar, etc.)

3. **Start development servers**:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
AI-Assistant-Watch-/
├── backend/          # Node.js API server
├── mobile/           # React Native mobile app
├── watch/            # React Native watch app
└── shared/           # Shared utilities and types
```

## 🛠️ Tech Stack

- **Frontend**: React Native (Expo)
- **Backend**: Node.js, Express
- **Database**: PostgreSQL
- **AI**: OpenAI API
- **Voice**: Web Speech API, Expo Audio
- **Calendar**: Google Calendar API, Microsoft Graph

## 📋 Development Status

- [x] Project setup
- [ ] Watch app development
- [ ] Mobile app development
- [ ] Backend API development
- [ ] AI integration
- [ ] Voice features
- [ ] Calendar integration
- [ ] Testing and deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details
