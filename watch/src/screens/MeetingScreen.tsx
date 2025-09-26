import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { useMeeting } from '../contexts/MeetingContext';

const { width, height } = Dimensions.get('window');

interface MeetingScreenProps {
  onBack: () => void;
}

const MeetingScreen: React.FC<MeetingScreenProps> = ({ onBack }) => {
  const { isRecording, meetingDuration, startMeeting, stopMeeting, addBookmark, addHighlight } = useMeeting();
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (isRecording) {
      // Start pulsing animation for recording
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRecordButtonPress = () => {
    if (isRecording) {
      stopMeeting();
    } else {
      startMeeting();
    }
  };

  const handleBackPress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onBack();
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 30,
    },
    backButton: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 12,
    },
    headerTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    meetingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    recordButton: {
      width: 140,
      height: 140,
      borderRadius: 70,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    recordButtonInner: {
      width: 120,
      height: 120,
      borderRadius: 60,
      justifyContent: 'center',
      alignItems: 'center',
    },
    recordIcon: {
      marginBottom: 4,
    },
    recordText: {
      fontSize: 12,
      fontWeight: '500',
      color: '#FFFFFF',
      textAlign: 'center',
    },
    durationContainer: {
      alignItems: 'center',
      marginTop: 30,
    },
    durationText: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    durationLabel: {
      fontSize: 14,
      color: '#CCCCCC',
    },
    statusContainer: {
      alignItems: 'center',
      marginTop: 20,
    },
    statusText: {
      fontSize: 16,
      fontWeight: '500',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    statusSubtext: {
      fontSize: 14,
      color: '#CCCCCC',
      textAlign: 'center',
      lineHeight: 20,
    },
    controlsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 40,
      opacity: isRecording ? 1 : 0.5,
    },
    controlButton: {
      width: 50,
      height: 50,
      borderRadius: 25,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    controlButtonDisabled: {
      opacity: 0.3,
    },
    meetingInfo: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: 12,
      padding: 16,
      marginTop: 20,
      width: '100%',
    },
    meetingInfoTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    meetingInfoText: {
      fontSize: 12,
      color: '#CCCCCC',
      lineHeight: 16,
    },
  });

  const getRecordButtonColors = () => {
    return isRecording ? ['#FF3B30', '#FF6B6B'] : ['#34C759', '#2ECC71'];
  };

  const getRecordButtonText = () => {
    return isRecording ? 'Stop Recording' : 'Start Recording';
  };

  const getStatusText = () => {
    return isRecording ? 'Recording in Progress' : 'Ready to Record';
  };

  const getStatusSubtext = () => {
    return isRecording 
      ? 'Your meeting is being recorded and transcribed in real-time'
      : 'Tap the record button to start capturing your meeting';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Meeting</Text>
      </View>

      <View style={styles.meetingContainer}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.recordButton}
            onPress={handleRecordButtonPress}
          >
            <LinearGradient
              colors={getRecordButtonColors()}
              style={styles.recordButtonInner}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons
                name={isRecording ? 'stop' : 'mic'}
                size={40}
                color="#FFFFFF"
                style={styles.recordIcon}
              />
              <Text style={styles.recordText}>{getRecordButtonText()}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.durationContainer}>
          <Text style={styles.durationText}>
            {formatTime(meetingDuration)}
          </Text>
          <Text style={styles.durationLabel}>
            {isRecording ? 'Recording Time' : 'Duration'}
          </Text>
        </View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>{getStatusText()}</Text>
          <Text style={styles.statusSubtext}>{getStatusSubtext()}</Text>
        </View>

        <View style={[styles.controlsContainer, !isRecording && styles.controlButtonDisabled]}>
          <TouchableOpacity
            style={[styles.controlButton, !isRecording && styles.controlButtonDisabled]}
            onPress={addBookmark}
            disabled={!isRecording}
          >
            <Ionicons name="bookmark" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.controlButton, !isRecording && styles.controlButtonDisabled]}
            onPress={addHighlight}
            disabled={!isRecording}
          >
            <Ionicons name="star" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.meetingInfo}>
          <Text style={styles.meetingInfoTitle}>Meeting Features</Text>
          <Text style={styles.meetingInfoText}>
            • Real-time transcription{'\n'}
            • AI-powered summaries{'\n'}
            • Action item extraction{'\n'}
            • Bookmark important moments{'\n'}
            • Highlight key decisions
          </Text>
        </View>
      </View>
    </View>
  );
};

export default MeetingScreen;
