import React, { createContext, useContext, useState } from 'react';
import * as Haptics from 'expo-haptics';

interface MeetingContextType {
  isRecording: boolean;
  meetingDuration: number;
  startMeeting: () => void;
  stopMeeting: () => void;
  addBookmark: () => void;
  addHighlight: () => void;
  currentMeeting: any | null;
}

const MeetingContext = createContext<MeetingContextType | undefined>(undefined);

export const useMeeting = () => {
  const context = useContext(MeetingContext);
  if (context === undefined) {
    throw new Error('useMeeting must be used within a MeetingProvider');
  }
  return context;
};

export const MeetingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [meetingDuration, setMeetingDuration] = useState(0);
  const [currentMeeting, setCurrentMeeting] = useState<any | null>(null);

  const startMeeting = () => {
    setIsRecording(true);
    setMeetingDuration(0);
    setCurrentMeeting({
      id: Date.now().toString(),
      startTime: new Date(),
      title: 'Meeting Recording',
    });
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    
    // Start duration counter
    const interval = setInterval(() => {
      setMeetingDuration(prev => prev + 1);
    }, 1000);
    
    // Store interval ID for cleanup
    (currentMeeting as any).intervalId = interval;
  };

  const stopMeeting = () => {
    setIsRecording(false);
    setCurrentMeeting(null);
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    // Clear interval
    if (currentMeeting?.intervalId) {
      clearInterval(currentMeeting.intervalId);
    }
  };

  const addBookmark = () => {
    if (isRecording) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      console.log('Bookmark added at', meetingDuration, 'seconds');
      // In a real app, this would save a bookmark with timestamp
    }
  };

  const addHighlight = () => {
    if (isRecording) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      console.log('Highlight added at', meetingDuration, 'seconds');
      // In a real app, this would save a highlight with timestamp
    }
  };

  const value: MeetingContextType = {
    isRecording,
    meetingDuration,
    startMeeting,
    stopMeeting,
    addBookmark,
    addHighlight,
    currentMeeting,
  };

  return <MeetingContext.Provider value={value}>{children}</MeetingContext.Provider>;
};
