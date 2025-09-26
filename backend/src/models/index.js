const { sequelize } = require('../config/database');
const { DataTypes } = require('sequelize');

// User Model
const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  timezone: {
    type: DataTypes.STRING,
    defaultValue: 'UTC'
  },
  preferences: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'users',
  timestamps: true
});

// Meeting Model
const Meeting = sequelize.define('Meeting', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  startTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  endTime: {
    type: DataTypes.DATE,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER, // in minutes
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('scheduled', 'in_progress', 'completed', 'cancelled'),
    defaultValue: 'scheduled'
  },
  participants: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  location: {
    type: DataTypes.STRING
  },
  meetingUrl: {
    type: DataTypes.STRING
  },
  isRecorded: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  recordingUrl: {
    type: DataTypes.STRING
  },
  transcript: {
    type: DataTypes.TEXT
  },
  summary: {
    type: DataTypes.TEXT
  },
  decisions: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  actionItems: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  glossary: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  bookmarks: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  highlights: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {}
  }
}, {
  tableName: 'meetings',
  timestamps: true
});

// Conversation Model (for AI chat history)
const Conversation = sequelize.define('Conversation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  type: {
    type: DataTypes.ENUM('voice', 'text', 'meeting_question'),
    defaultValue: 'text'
  },
  context: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  }
}, {
  tableName: 'conversations',
  timestamps: true
});

// Message Model (for AI chat messages)
const Message = sequelize.define('Message', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  role: {
    type: DataTypes.ENUM('user', 'assistant', 'system'),
    allowNull: false
  },
  messageType: {
    type: DataTypes.ENUM('text', 'voice', 'image', 'file'),
    defaultValue: 'text'
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {}
  }
}, {
  tableName: 'messages',
  timestamps: true
});

// Calendar Integration Model
const CalendarIntegration = sequelize.define('CalendarIntegration', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  provider: {
    type: DataTypes.ENUM('google', 'outlook', 'apple'),
    allowNull: false
  },
  accessToken: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  refreshToken: {
    type: DataTypes.TEXT
  },
  tokenExpiry: {
    type: DataTypes.DATE
  },
  calendarId: {
    type: DataTypes.STRING
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  syncSettings: {
    type: DataTypes.JSONB,
    defaultValue: {}
  }
}, {
  tableName: 'calendar_integrations',
  timestamps: true
});

// Define associations
User.hasMany(Meeting, { foreignKey: 'userId', as: 'meetings' });
Meeting.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasMany(Conversation, { foreignKey: 'userId', as: 'conversations' });
Conversation.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Conversation.hasMany(Message, { foreignKey: 'conversationId', as: 'messages' });
Message.belongsTo(Conversation, { foreignKey: 'conversationId', as: 'conversation' });

User.hasMany(CalendarIntegration, { foreignKey: 'userId', as: 'calendarIntegrations' });
CalendarIntegration.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  User,
  Meeting,
  Conversation,
  Message,
  CalendarIntegration,
  sequelize
};
