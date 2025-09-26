import React, { createContext, useContext, useState, useRef } from 'react';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';

interface VoiceContextType {
  isListening: boolean;
  isSpeaking: boolean;
  startListening: () => Promise<void>;
  stopListening: () => void;
  speak: (text: string) => Promise<void>;
  stopSpeaking: () => void;
  lastQuery: string | null;
  lastResponse: string | null;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export const useVoice = () => {
  const context = useContext(VoiceContext);
  if (context === undefined) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
};

export const VoiceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastQuery, setLastQuery] = useState<string | null>(null);
  const [lastResponse, setLastResponse] = useState<string | null>(null);
  const speechTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startListening = async () => {
    try {
      setIsListening(true);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      
      // In a real app, this would start voice recognition
      // For demo purposes, we'll simulate it
      console.log('Started listening...');
      
      // Simulate listening for 3 seconds
      setTimeout(() => {
        stopListening();
        // Simulate a query
        const mockQuery = "What's the weather like today?";
        setLastQuery(mockQuery);
        handleVoiceQuery(mockQuery);
      }, 3000);
      
    } catch (error) {
      console.error('Failed to start listening:', error);
      setIsListening(false);
    }
  };

  const stopListening = () => {
    setIsListening(false);
    console.log('Stopped listening');
  };

  const handleVoiceQuery = async (query: string) => {
    try {
      // In a real app, this would send the query to the AI service
      const mockResponse = "The weather is sunny with a temperature of 22°C. Perfect for outdoor activities!";
      setLastResponse(mockResponse);
      await speak(mockResponse);
    } catch (error) {
      console.error('Failed to process voice query:', error);
    }
  };

  const speak = async (text: string) => {
    try {
      setIsSpeaking(true);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      
      return new Promise<void>((resolve, reject) => {
        Speech.speak(text, {
          language: 'en',
          pitch: 1.0,
          rate: 0.8,
          onDone: () => {
            setIsSpeaking(false);
            resolve();
          },
          onError: (error) => {
            setIsSpeaking(false);
            reject(error);
          },
        });
      });
    } catch (error) {
      console.error('Failed to speak:', error);
      setIsSpeaking(false);
      throw error;
    }
  };

  const stopSpeaking = () => {
    Speech.stop();
    setIsSpeaking(false);
  };

  const value: VoiceContextType = {
    isListening,
    isSpeaking,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
    lastQuery,
    lastResponse,
  };

  return <VoiceContext.Provider value={value}>{children}</VoiceContext.Provider>;
};
