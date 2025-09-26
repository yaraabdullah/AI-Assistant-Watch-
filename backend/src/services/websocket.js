const logger = require('../utils/logger');

const setupWebSocket = (io) => {
  io.on('connection', (socket) => {
    logger.info('Client connected', { socketId: socket.id });
    
    // Join user room for personalized updates
    socket.on('join-user-room', (userId) => {
      socket.join(`user-${userId}`);
      logger.info('User joined room', { socketId: socket.id, userId });
    });
    
    // Handle meeting events
    socket.on('meeting-started', (data) => {
      const { meetingId, userId } = data;
      socket.to(`user-${userId}`).emit('meeting-status-changed', {
        meetingId,
        status: 'started',
        timestamp: new Date().toISOString()
      });
    });
    
    socket.on('meeting-stopped', (data) => {
      const { meetingId, userId } = data;
      socket.to(`user-${userId}`).emit('meeting-status-changed', {
        meetingId,
        status: 'stopped',
        timestamp: new Date().toISOString()
      });
    });
    
    // Handle real-time transcription
    socket.on('transcription-chunk', (data) => {
      const { meetingId, userId, chunk } = data;
      socket.to(`user-${userId}`).emit('transcription-update', {
        meetingId,
        chunk,
        timestamp: new Date().toISOString()
      });
    });
    
    // Handle voice commands
    socket.on('voice-command', (data) => {
      const { userId, command, audioData } = data;
      logger.info('Voice command received', { socketId: socket.id, userId, command });
      
      // Process voice command and send response
      socket.emit('voice-response', {
        command,
        response: 'Command processed successfully',
        timestamp: new Date().toISOString()
      });
    });
    
    // Handle AI chat
    socket.on('ai-message', (data) => {
      const { userId, message, conversationId } = data;
      logger.info('AI message received', { socketId: socket.id, userId, conversationId });
      
      // Process AI message and send response
      socket.emit('ai-response', {
        conversationId,
        message: 'AI response here',
        timestamp: new Date().toISOString()
      });
    });
    
    // Handle calendar updates
    socket.on('calendar-update', (data) => {
      const { userId, event } = data;
      socket.to(`user-${userId}`).emit('calendar-event-updated', {
        event,
        timestamp: new Date().toISOString()
      });
    });
    
    // Handle disconnect
    socket.on('disconnect', (reason) => {
      logger.info('Client disconnected', { socketId: socket.id, reason });
    });
    
    // Handle errors
    socket.on('error', (error) => {
      logger.error('Socket error', { socketId: socket.id, error: error.message });
    });
  });
  
  // Broadcast system-wide updates
  const broadcastSystemUpdate = (type, data) => {
    io.emit('system-update', {
      type,
      data,
      timestamp: new Date().toISOString()
    });
  };
  
  // Export broadcast function for use in other parts of the app
  io.broadcastSystemUpdate = broadcastSystemUpdate;
};

module.exports = { setupWebSocket };
