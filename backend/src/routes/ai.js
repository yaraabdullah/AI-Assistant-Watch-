const express = require('express');
const multer = require('multer');
const aiService = require('../services/aiService');
const { authenticateToken } = require('../middleware/auth');
const logger = require('../utils/logger');

const router = express.Router();

// Configure multer for audio uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 50 * 1024 * 1024 // 50MB default
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'), false);
    }
  }
});

// Voice query endpoint
router.post('/voice-query', authenticateToken, async (req, res) => {
  try {
    const { query, context } = req.body;
    
    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const response = await aiService.generateVoiceResponse(query, context);
    
    res.json({
      success: true,
      data: response
    });
  } catch (error) {
    logger.error('Voice query failed:', error);
    res.status(500).json({ 
      error: 'Failed to process voice query',
      message: error.message 
    });
  }
});

// Transcribe audio endpoint
router.post('/transcribe', authenticateToken, upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Audio file is required' });
    }

    const { language = 'en' } = req.body;
    const transcription = await aiService.transcribeAudio(req.file.buffer, language);
    
    res.json({
      success: true,
      data: transcription
    });
  } catch (error) {
    logger.error('Transcription failed:', error);
    res.status(500).json({ 
      error: 'Failed to transcribe audio',
      message: error.message 
    });
  }
});

// Generate speech endpoint
router.post('/speech', authenticateToken, async (req, res) => {
  try {
    const { text, voice = 'alloy' } = req.body;
    
    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const audioBuffer = await aiService.generateSpeech(text, voice);
    
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': audioBuffer.length
    });
    
    res.send(audioBuffer);
  } catch (error) {
    logger.error('Speech generation failed:', error);
    res.status(500).json({ 
      error: 'Failed to generate speech',
      message: error.message 
    });
  }
});

// Process meeting chunk (real-time)
router.post('/meeting-chunk', authenticateToken, async (req, res) => {
  try {
    const { chunk, meetingContext } = req.body;
    
    if (!chunk) {
      return res.status(400).json({ error: 'Chunk is required' });
    }

    const processed = await aiService.processMeetingChunk(chunk, meetingContext);
    
    res.json({
      success: true,
      data: processed
    });
  } catch (error) {
    logger.error('Meeting chunk processing failed:', error);
    res.status(500).json({ 
      error: 'Failed to process meeting chunk',
      message: error.message 
    });
  }
});

// Generate meeting summary
router.post('/meeting-summary', authenticateToken, async (req, res) => {
  try {
    const { transcript, participants = [] } = req.body;
    
    if (!transcript) {
      return res.status(400).json({ error: 'Transcript is required' });
    }

    const summary = await aiService.generateMeetingSummary(transcript, participants);
    
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    logger.error('Meeting summary generation failed:', error);
    res.status(500).json({ 
      error: 'Failed to generate meeting summary',
      message: error.message 
    });
  }
});

// Generate calendar suggestions
router.post('/calendar-suggestions', authenticateToken, async (req, res) => {
  try {
    const { context } = req.body;
    
    const suggestions = await aiService.generateCalendarSuggestions(context);
    
    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    logger.error('Calendar suggestions generation failed:', error);
    res.status(500).json({ 
      error: 'Failed to generate calendar suggestions',
      message: error.message 
    });
  }
});

// Wake word detection (placeholder - would integrate with actual wake word detection)
router.post('/wake-word', authenticateToken, async (req, res) => {
  try {
    const { audioData } = req.body;
    
    // This would integrate with actual wake word detection service
    // For now, return a simple response
    const isWakeWord = Math.random() > 0.5; // Placeholder logic
    
    res.json({
      success: true,
      data: {
        isWakeWord,
        confidence: isWakeWord ? 0.85 : 0.15
      }
    });
  } catch (error) {
    logger.error('Wake word detection failed:', error);
    res.status(500).json({ 
      error: 'Failed to detect wake word',
      message: error.message 
    });
  }
});

module.exports = router;
