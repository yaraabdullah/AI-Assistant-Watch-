# AI Assistant Watch & Companion App - Setup Guide

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 15+
- Redis (optional, for caching)
- Expo CLI (`npm install -g @expo/cli`)
- Docker and Docker Compose (optional)

### 1. Install Dependencies

```bash
# Install all dependencies for all projects
npm run install:all
```

### 2. Environment Setup

#### Backend Environment
```bash
cd backend
cp env.example .env
```

Edit `.env` with your configuration:
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database
DATABASE_URL=postgresql://username:password@localhost:5432/ai_assistant_watch
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ai_assistant_watch
DB_USER=username
DB_PASSWORD=password

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key-here
OPENAI_MODEL=gpt-4
OPENAI_WHISPER_MODEL=whisper-1

# Google Calendar API
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:3000/auth/google/callback

# Microsoft Graph API
MICROSOFT_CLIENT_ID=your-microsoft-client-id
MICROSOFT_CLIENT_SECRET=your-microsoft-client-secret
MICROSOFT_REDIRECT_URI=http://localhost:3000/auth/microsoft/callback
```

#### Mobile App Environment
```bash
cd mobile
cp .env.example .env
```

Edit `.env`:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
EXPO_PUBLIC_WS_URL=ws://localhost:3001
```

#### Watch App Environment
```bash
cd watch
cp .env.example .env
```

Edit `.env`:
```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api
EXPO_PUBLIC_WS_URL=ws://localhost:3001
```

### 3. Database Setup

#### Option A: Using Docker (Recommended)
```bash
# Start PostgreSQL and Redis
docker-compose up postgres redis -d

# Wait for database to be ready, then run migrations
cd backend
npm run migrate
```

#### Option B: Local PostgreSQL
```bash
# Create database
createdb ai_assistant_watch

# Run migrations
cd backend
npm run migrate
```

### 4. Start Development Servers

#### Option A: Start All Services
```bash
# From project root
npm run dev
```

#### Option B: Start Individually
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Mobile App
cd mobile
npm start

# Terminal 3 - Watch App
cd watch
npm start
```

### 5. Access the Applications

- **Backend API**: http://localhost:3000/api
- **Mobile App**: Scan QR code with Expo Go app
- **Watch App**: Scan QR code with Expo Go app
- **API Health Check**: http://localhost:3000/api/health

## 📱 Mobile App Features

### Home Dashboard
- Daily brief with weather and gold prices
- Today's meetings overview
- Quick action buttons
- AI news feed

### Meetings Hub
- View all recorded meetings
- Meeting details with transcripts
- AI-generated summaries
- Action items and decisions
- Bookmarks and highlights

### Calendar Integration
- Sync with Google Calendar and Outlook
- Voice-scheduled events
- Smart agenda suggestions

### Voice Copilot
- Advanced AI chat interface
- Voice and text input
- Personal memory integration
- Document analysis

### Library
- Archive of all transcripts
- Search functionality
- Filter by date, people, or keywords

## ⌚ Watch App Features

### Voice Assistant
- Wake word activation
- Real-time voice queries
- Immediate AI responses
- Quick action shortcuts

### Meeting Mode
- One-tap meeting recording
- Real-time transcription
- Mid-meeting AI assistance
- Bookmark and highlight controls

### Smart Scheduling
- Voice commands for calendar
- Conflict detection
- Time suggestions

### Quick Controls
- Crown tap for bookmarks
- Double press for highlights
- Visual status indicators

## 🔧 Backend API Features

### Authentication
- JWT-based authentication
- User registration and login
- Profile management
- Password reset

### AI Integration
- OpenAI GPT-4 for responses
- Whisper for transcription
- Text-to-speech generation
- Meeting summarization

### Meeting Management
- CRUD operations for meetings
- Real-time recording
- Transcript processing
- AI-powered insights

### Calendar Integration
- Google Calendar API
- Microsoft Graph API
- Event synchronization
- Smart scheduling

### WebSocket Support
- Real-time communication
- Live transcription updates
- Voice command processing
- Meeting status updates

## 🗄️ Database Schema

### Core Tables
- `users` - User accounts and preferences
- `meetings` - Meeting records and metadata
- `conversations` - AI chat history
- `messages` - Individual chat messages
- `calendar_integrations` - Calendar provider connections

### Key Features
- PostgreSQL with Sequelize ORM
- JSONB columns for flexible data
- Proper indexing for performance
- Data retention policies

## 🚀 Deployment

### Using Docker
```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Manual Deployment
1. Set up production database
2. Configure environment variables
3. Build applications
4. Deploy to your preferred platform

## 🔐 Security Features

- JWT authentication
- Rate limiting
- Input validation
- SQL injection prevention
- CORS configuration
- Security headers
- File upload restrictions

## 📊 Monitoring and Logging

- Winston logging
- Health check endpoints
- Error tracking
- Performance monitoring
- WebSocket connection monitoring

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Run specific test suites
npm run test:unit
npm run test:integration
```

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Meeting Endpoints
- `GET /api/meetings` - List meetings
- `POST /api/meetings` - Create meeting
- `GET /api/meetings/:id` - Get meeting details
- `PUT /api/meetings/:id` - Update meeting
- `DELETE /api/meetings/:id` - Delete meeting

### AI Endpoints
- `POST /api/ai/voice-query` - Send voice query
- `POST /api/ai/transcribe` - Transcribe audio
- `POST /api/ai/speech` - Generate speech
- `POST /api/ai/meeting-summary` - Generate summary

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check PostgreSQL is running
   - Verify connection string
   - Ensure database exists

2. **OpenAI API Errors**
   - Verify API key is correct
   - Check API quota and billing
   - Ensure model availability

3. **Mobile App Won't Connect**
   - Check API URL configuration
   - Verify backend is running
   - Check network connectivity

4. **Watch App Issues**
   - Ensure proper Expo setup
   - Check device compatibility
   - Verify permissions

### Getting Help

- Check the logs in `backend/logs/`
- Review API responses in browser dev tools
- Use Expo debugging tools for mobile issues
- Check Docker logs for container issues

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the troubleshooting guide
