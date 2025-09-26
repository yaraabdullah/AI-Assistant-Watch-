const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// Get user dashboard data
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    const { date = new Date().toISOString().split('T')[0] } = req.query;
    
    // This would fetch real data from database
    const dashboardData = {
      date,
      meetings: [],
      reminders: [],
      weather: {
        temperature: 22,
        condition: 'Sunny',
        location: 'New York'
      },
      goldPrice: {
        price: 2045.50,
        change: 12.30,
        changePercent: 0.60
      },
      aiNews: [
        {
          title: 'Latest AI Developments',
          summary: 'New breakthroughs in voice recognition technology',
          source: 'AI News',
          publishedAt: new Date().toISOString()
        }
      ],
      quickActions: [
        { id: 'start-meeting', title: 'Start Meeting', icon: 'mic' },
        { id: 'ask-ai', title: 'Ask AI', icon: 'chat' },
        { id: 'schedule', title: 'Schedule', icon: 'calendar' }
      ]
    };
    
    res.json({
      success: true,
      data: dashboardData
    });
  } catch (error) {
    logger.error('Failed to fetch dashboard data:', error);
    res.status(500).json({ 
      error: 'Failed to fetch dashboard data',
      message: error.message 
    });
  }
});

// Get user preferences
router.get('/preferences', authenticateToken, async (req, res) => {
  try {
    const preferences = {
      voice: {
        wakeWord: 'Hey Assistant',
        voice: 'alloy',
        speed: 1.0,
        language: 'en'
      },
      notifications: {
        meetingReminders: true,
        aiInsights: true,
        calendarSync: true
      },
      privacy: {
        dataRetention: 30, // days
        shareAnalytics: false
      },
      appearance: {
        theme: 'light',
        fontSize: 'medium'
      }
    };
    
    res.json({
      success: true,
      data: preferences
    });
  } catch (error) {
    logger.error('Failed to fetch preferences:', error);
    res.status(500).json({ 
      error: 'Failed to fetch preferences',
      message: error.message 
    });
  }
});

// Update user preferences
router.put('/preferences', authenticateToken, async (req, res) => {
  try {
    const preferences = req.body;
    
    // This would update user preferences in database
    res.json({
      success: true,
      data: preferences,
      message: 'Preferences updated successfully'
    });
  } catch (error) {
    logger.error('Failed to update preferences:', error);
    res.status(500).json({ 
      error: 'Failed to update preferences',
      message: error.message 
    });
  }
});

module.exports = router;
