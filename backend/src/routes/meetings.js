const express = require('express');
const { Meeting, User } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const aiService = require('../services/aiService');
const logger = require('../utils/logger');

const router = express.Router();

// Get all meetings for user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status, startDate, endDate } = req.query;
    const offset = (page - 1) * limit;
    
    const whereClause = { userId: req.user.id };
    
    if (status) {
      whereClause.status = status;
    }
    
    if (startDate && endDate) {
      whereClause.startTime = {
        [require('sequelize').Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }
    
    const meetings = await Meeting.findAndCountAll({
      where: whereClause,
      order: [['startTime', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset),
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email']
      }]
    });
    
    res.json({
      success: true,
      data: {
        meetings: meetings.rows,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: meetings.count,
          pages: Math.ceil(meetings.count / limit)
        }
      }
    });
  } catch (error) {
    logger.error('Failed to fetch meetings:', error);
    res.status(500).json({ 
      error: 'Failed to fetch meetings',
      message: error.message 
    });
  }
});

// Get specific meeting
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const meeting = await Meeting.findOne({
      where: { 
        id, 
        userId: req.user.id 
      },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'firstName', 'lastName', 'email']
      }]
    });
    
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    res.json({
      success: true,
      data: meeting
    });
  } catch (error) {
    logger.error('Failed to fetch meeting:', error);
    res.status(500).json({ 
      error: 'Failed to fetch meeting',
      message: error.message 
    });
  }
});

// Create new meeting
router.post('/', authenticateToken, async (req, res) => {
  try {
    const {
      title,
      description,
      startTime,
      endTime,
      participants = [],
      location,
      meetingUrl,
      isRecorded = false
    } = req.body;
    
    if (!title || !startTime || !endTime) {
      return res.status(400).json({ 
        error: 'Title, start time, and end time are required' 
      });
    }
    
    const duration = Math.round((new Date(endTime) - new Date(startTime)) / (1000 * 60));
    
    const meeting = await Meeting.create({
      title,
      description,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      duration,
      participants,
      location,
      meetingUrl,
      isRecorded,
      userId: req.user.id
    });
    
    res.status(201).json({
      success: true,
      data: meeting
    });
  } catch (error) {
    logger.error('Failed to create meeting:', error);
    res.status(500).json({ 
      error: 'Failed to create meeting',
      message: error.message 
    });
  }
});

// Update meeting
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Remove userId from update data to prevent unauthorized changes
    delete updateData.userId;
    
    const [updatedRows] = await Meeting.update(updateData, {
      where: { 
        id, 
        userId: req.user.id 
      },
      returning: true
    });
    
    if (updatedRows === 0) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    const updatedMeeting = await Meeting.findByPk(id);
    
    res.json({
      success: true,
      data: updatedMeeting
    });
  } catch (error) {
    logger.error('Failed to update meeting:', error);
    res.status(500).json({ 
      error: 'Failed to update meeting',
      message: error.message 
    });
  }
});

// Delete meeting
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedRows = await Meeting.destroy({
      where: { 
        id, 
        userId: req.user.id 
      }
    });
    
    if (deletedRows === 0) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    res.json({
      success: true,
      message: 'Meeting deleted successfully'
    });
  } catch (error) {
    logger.error('Failed to delete meeting:', error);
    res.status(500).json({ 
      error: 'Failed to delete meeting',
      message: error.message 
    });
  }
});

// Start meeting recording
router.post('/:id/start-recording', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    const meeting = await Meeting.findOne({
      where: { 
        id, 
        userId: req.user.id 
      }
    });
    
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    await meeting.update({
      status: 'in_progress',
      isRecorded: true
    });
    
    res.json({
      success: true,
      data: {
        meetingId: id,
        status: 'recording_started',
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    logger.error('Failed to start recording:', error);
    res.status(500).json({ 
      error: 'Failed to start recording',
      message: error.message 
    });
  }
});

// Stop meeting recording and generate summary
router.post('/:id/stop-recording', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { transcript, participants = [] } = req.body;
    
    const meeting = await Meeting.findOne({
      where: { 
        id, 
        userId: req.user.id 
      }
    });
    
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    // Generate AI summary if transcript is provided
    let summary = null;
    if (transcript) {
      try {
        summary = await aiService.generateMeetingSummary(transcript, participants);
      } catch (aiError) {
        logger.warn('AI summary generation failed:', aiError);
      }
    }
    
    await meeting.update({
      status: 'completed',
      transcript: transcript || meeting.transcript,
      summary: summary?.summary || meeting.summary,
      decisions: summary?.decisions || meeting.decisions,
      actionItems: summary?.actionItems || meeting.actionItems,
      glossary: summary?.glossary || meeting.glossary
    });
    
    res.json({
      success: true,
      data: {
        meetingId: id,
        status: 'recording_stopped',
        summary: summary,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    logger.error('Failed to stop recording:', error);
    res.status(500).json({ 
      error: 'Failed to stop recording',
      message: error.message 
    });
  }
});

// Add bookmark to meeting
router.post('/:id/bookmarks', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { timestamp, note, type = 'general' } = req.body;
    
    const meeting = await Meeting.findOne({
      where: { 
        id, 
        userId: req.user.id 
      }
    });
    
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    const bookmark = {
      id: require('crypto').randomUUID(),
      timestamp,
      note,
      type,
      createdAt: new Date().toISOString()
    };
    
    const currentBookmarks = meeting.bookmarks || [];
    currentBookmarks.push(bookmark);
    
    await meeting.update({
      bookmarks: currentBookmarks
    });
    
    res.json({
      success: true,
      data: bookmark
    });
  } catch (error) {
    logger.error('Failed to add bookmark:', error);
    res.status(500).json({ 
      error: 'Failed to add bookmark',
      message: error.message 
    });
  }
});

// Add highlight to meeting
router.post('/:id/highlights', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { text, timestamp, type = 'decision' } = req.body;
    
    const meeting = await Meeting.findOne({
      where: { 
        id, 
        userId: req.user.id 
      }
    });
    
    if (!meeting) {
      return res.status(404).json({ error: 'Meeting not found' });
    }
    
    const highlight = {
      id: require('crypto').randomUUID(),
      text,
      timestamp,
      type,
      createdAt: new Date().toISOString()
    };
    
    const currentHighlights = meeting.highlights || [];
    currentHighlights.push(highlight);
    
    await meeting.update({
      highlights: currentHighlights
    });
    
    res.json({
      success: true,
      data: highlight
    });
  } catch (error) {
    logger.error('Failed to add highlight:', error);
    res.status(500).json({ 
      error: 'Failed to add highlight',
      message: error.message 
    });
  }
});

module.exports = router;
