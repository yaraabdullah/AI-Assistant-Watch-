const OpenAI = require('openai');
const logger = require('../utils/logger');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

class AIService {
  constructor() {
    this.model = process.env.OPENAI_MODEL || 'gpt-4';
    this.whisperModel = process.env.OPENAI_WHISPER_MODEL || 'whisper-1';
  }

  // Transcribe audio to text
  async transcribeAudio(audioBuffer, language = 'en') {
    try {
      const transcription = await openai.audio.transcriptions.create({
        file: audioBuffer,
        model: this.whisperModel,
        language: language,
        response_format: 'verbose_json',
        timestamp_granularities: ['word', 'segment']
      });

      logger.info('Audio transcription completed', {
        duration: transcription.duration,
        language: transcription.language
      });

      return {
        text: transcription.text,
        language: transcription.language,
        duration: transcription.duration,
        words: transcription.words || [],
        segments: transcription.segments || []
      };
    } catch (error) {
      logger.error('Audio transcription failed:', error);
      throw new Error('Failed to transcribe audio');
    }
  }

  // Generate AI response for voice queries
  async generateVoiceResponse(query, context = {}) {
    try {
      const systemPrompt = `You are an AI assistant for a smartwatch. Provide concise, helpful responses that are suitable for voice output. 
      Keep responses under 100 words and speak naturally. Context: ${JSON.stringify(context)}`;

      const completion = await openai.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: query }
        ],
        max_tokens: 150,
        temperature: 0.7
      });

      const response = completion.choices[0].message.content;
      
      logger.info('AI voice response generated', {
        queryLength: query.length,
        responseLength: response.length
      });

      return {
        text: response,
        tokens: completion.usage.total_tokens
      };
    } catch (error) {
      logger.error('AI voice response generation failed:', error);
      throw new Error('Failed to generate AI response');
    }
  }

  // Generate meeting summary
  async generateMeetingSummary(transcript, participants = []) {
    try {
      const systemPrompt = `Analyze this meeting transcript and provide:
      1. Executive Summary (2-3 sentences)
      2. Key Decisions (bullet points)
      3. Action Items (with assignees if mentioned)
      4. Important Terms/Glossary (definitions of technical terms)
      
      Participants: ${participants.join(', ')}
      
      Format as JSON with keys: summary, decisions, actionItems, glossary`;

      const completion = await openai.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: transcript }
        ],
        max_tokens: 1000,
        temperature: 0.3
      });

      const response = completion.choices[0].message.content;
      
      // Try to parse JSON response
      try {
        const parsed = JSON.parse(response);
        logger.info('Meeting summary generated successfully');
        return parsed;
      } catch (parseError) {
        // Fallback to text response
        return {
          summary: response,
          decisions: [],
          actionItems: [],
          glossary: []
        };
      }
    } catch (error) {
      logger.error('Meeting summary generation failed:', error);
      throw new Error('Failed to generate meeting summary');
    }
  }

  // Generate text-to-speech audio
  async generateSpeech(text, voice = 'alloy') {
    try {
      const response = await openai.audio.speech.create({
        model: 'tts-1',
        voice: voice,
        input: text,
        response_format: 'mp3'
      });

      const audioBuffer = Buffer.from(await response.arrayBuffer());
      
      logger.info('Text-to-speech generated', {
        textLength: text.length,
        audioSize: audioBuffer.length
      });

      return audioBuffer;
    } catch (error) {
      logger.error('Text-to-speech generation failed:', error);
      throw new Error('Failed to generate speech');
    }
  }

  // Process meeting in real-time
  async processMeetingChunk(chunk, meetingContext = {}) {
    try {
      const systemPrompt = `You are processing a live meeting transcript chunk. 
      Provide real-time insights about:
      - Key topics being discussed
      - Important decisions being made
      - Action items mentioned
      - Technical terms that might need explanation
      
      Meeting context: ${JSON.stringify(meetingContext)}
      
      Respond with a brief JSON object containing: topics, decisions, actionItems, technicalTerms`;

      const completion = await openai.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: chunk }
        ],
        max_tokens: 300,
        temperature: 0.5
      });

      const response = completion.choices[0].message.content;
      
      try {
        return JSON.parse(response);
      } catch (parseError) {
        return {
          topics: [],
          decisions: [],
          actionItems: [],
          technicalTerms: []
        };
      }
    } catch (error) {
      logger.error('Meeting chunk processing failed:', error);
      return {
        topics: [],
        decisions: [],
        actionItems: [],
        technicalTerms: []
      };
    }
  }

  // Generate calendar event suggestions
  async generateCalendarSuggestions(context) {
    try {
      const systemPrompt = `Based on the context, suggest calendar events or schedule optimizations.
      Context: ${JSON.stringify(context)}
      
      Provide suggestions as JSON array with: title, suggestedTime, duration, priority, reason`;

      const completion = await openai.chat.completions.create({
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: 'Generate calendar suggestions' }
        ],
        max_tokens: 500,
        temperature: 0.7
      });

      const response = completion.choices[0].message.content;
      
      try {
        return JSON.parse(response);
      } catch (parseError) {
        return [];
      }
    } catch (error) {
      logger.error('Calendar suggestions generation failed:', error);
      return [];
    }
  }
}

module.exports = new AIService();
