import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useAuth } from '../contexts/AuthContext';
import { useVoice } from '../contexts/VoiceContext';
import { useMeeting } from '../contexts/MeetingContext';

const { width, height } = Dimensions.get('window');

interface HomeScreenProps {
  onNavigate: (screen: string) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { isListening, isSpeaking, lastQuery, lastResponse } = useVoice();
  const { isRecording, meetingDuration } = useMeeting();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const quickActions = [
    {
      id: 'voice',
      title: 'Ask AI',
      icon: 'chatbubbles',
      color: '#007AFF',
      onPress: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onNavigate('voice');
      },
    },
    {
      id: 'meeting',
      title: isRecording ? 'Stop Meeting' : 'Start Meeting',
      icon: isRecording ? 'stop-circle' : 'mic',
      color: isRecording ? '#FF3B30' : '#34C759',
      onPress: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        onNavigate('meeting');
      },
    },
    {
      id: 'schedule',
      title: 'Schedule',
      icon: 'calendar',
      color: '#FF9500',
      onPress: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        // Navigate to scheduling
      },
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: 'settings',
      color: '#8E8E93',
      onPress: () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onNavigate('settings');
      },
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
    },
    header: {
      alignItems: 'center',
      marginBottom: 20,
    },
    greeting: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 4,
    },
    time: {
      fontSize: 14,
      color: '#CCCCCC',
    },
    statusContainer: {
      alignItems: 'center',
      marginBottom: 20,
    },
    statusIndicator: {
      width: 12,
      height: 12,
      borderRadius: 6,
      marginBottom: 8,
    },
    statusText: {
      fontSize: 12,
      color: '#CCCCCC',
      textAlign: 'center',
    },
    listeningIndicator: {
      backgroundColor: '#34C759',
    },
    speakingIndicator: {
      backgroundColor: '#007AFF',
    },
    recordingIndicator: {
      backgroundColor: '#FF3B30',
    },
    idleIndicator: {
      backgroundColor: '#8E8E93',
    },
    lastQueryContainer: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: 12,
      padding: 12,
      marginBottom: 16,
    },
    lastQueryText: {
      fontSize: 12,
      color: '#CCCCCC',
      marginBottom: 4,
    },
    lastResponseText: {
      fontSize: 14,
      color: '#FFFFFF',
      lineHeight: 18,
    },
    quickActionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    quickActionButton: {
      width: (width - 48) / 2,
      height: 80,
      borderRadius: 16,
      marginBottom: 12,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 5,
    },
    quickActionIcon: {
      marginBottom: 8,
    },
    quickActionText: {
      fontSize: 12,
      fontWeight: '500',
      color: '#FFFFFF',
      textAlign: 'center',
    },
    meetingStatus: {
      backgroundColor: 'rgba(255, 59, 48, 0.2)',
      borderRadius: 12,
      padding: 12,
      marginBottom: 16,
      alignItems: 'center',
    },
    meetingStatusText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#FF3B30',
      marginBottom: 4,
    },
    meetingDuration: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#FFFFFF',
    },
  });

  const getStatusIndicator = () => {
    if (isRecording) return 'recordingIndicator';
    if (isListening) return 'listeningIndicator';
    if (isSpeaking) return 'speakingIndicator';
    return 'idleIndicator';
  };

  const getStatusText = () => {
    if (isRecording) return 'Recording Meeting';
    if (isListening) return 'Listening...';
    if (isSpeaking) return 'Speaking...';
    return 'Ready';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Hello, {user?.firstName || 'User'}
        </Text>
        <Text style={styles.time}>
          {new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>

      <View style={styles.statusContainer}>
        <View style={[styles.statusIndicator, styles[getStatusIndicator()]]} />
        <Text style={styles.statusText}>{getStatusText()}</Text>
      </View>

      {isRecording && (
        <View style={styles.meetingStatus}>
          <Text style={styles.meetingStatusText}>Meeting in Progress</Text>
          <Text style={styles.meetingDuration}>
            {formatTime(meetingDuration)}
          </Text>
        </View>
      )}

      {lastQuery && lastResponse && (
        <View style={styles.lastQueryContainer}>
          <Text style={styles.lastQueryText}>Last Query:</Text>
          <Text style={styles.lastResponseText}>{lastResponse}</Text>
        </View>
      )}

      <View style={styles.quickActionsGrid}>
        {quickActions.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={styles.quickActionButton}
            onPress={action.onPress}
          >
            <LinearGradient
              colors={[action.color, action.color + 'CC']}
              style={StyleSheet.absoluteFillObject}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
            <Ionicons
              name={action.icon as any}
              size={24}
              color="#FFFFFF"
              style={styles.quickActionIcon}
            />
            <Text style={styles.quickActionText}>{action.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
