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

import { useVoice } from '../contexts/VoiceContext';

const { width, height } = Dimensions.get('window');

interface VoiceAssistantScreenProps {
  onBack: () => void;
}

const VoiceAssistantScreen: React.FC<VoiceAssistantScreenProps> = ({ onBack }) => {
  const { isListening, isSpeaking, startListening, stopListening, speak, lastQuery, lastResponse } = useVoice();
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    if (isListening) {
      // Start pulsing animation
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();
      return () => pulse.stop();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isListening]);

  const handleVoiceButtonPress = async () => {
    if (isListening) {
      stopListening();
    } else if (isSpeaking) {
      // Stop speaking
    } else {
      await startListening();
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
    voiceContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    voiceButton: {
      width: 120,
      height: 120,
      borderRadius: 60,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    voiceButtonInner: {
      width: 100,
      height: 100,
      borderRadius: 50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    voiceIcon: {
      marginBottom: 4,
    },
    voiceText: {
      fontSize: 12,
      fontWeight: '500',
      color: '#FFFFFF',
      textAlign: 'center',
    },
    statusContainer: {
      alignItems: 'center',
      marginTop: 30,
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
    queryContainer: {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderRadius: 12,
      padding: 16,
      marginTop: 20,
      width: '100%',
    },
    queryLabel: {
      fontSize: 12,
      color: '#CCCCCC',
      marginBottom: 8,
    },
    queryText: {
      fontSize: 14,
      color: '#FFFFFF',
      lineHeight: 18,
    },
    responseContainer: {
      backgroundColor: 'rgba(0, 122, 255, 0.2)',
      borderRadius: 12,
      padding: 16,
      marginTop: 12,
      width: '100%',
    },
    responseLabel: {
      fontSize: 12,
      color: '#007AFF',
      marginBottom: 8,
    },
    responseText: {
      fontSize: 14,
      color: '#FFFFFF',
      lineHeight: 18,
    },
    quickActions: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 30,
    },
    quickActionButton: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  const getVoiceButtonColors = () => {
    if (isListening) return ['#34C759', '#2ECC71'];
    if (isSpeaking) return ['#007AFF', '#5AC8FA'];
    return ['#8E8E93', '#A8A8A8'];
  };

  const getVoiceButtonText = () => {
    if (isListening) return 'Listening...';
    if (isSpeaking) return 'Speaking...';
    return 'Tap to Ask';
  };

  const getStatusText = () => {
    if (isListening) return 'Listening for your question...';
    if (isSpeaking) return 'Processing your request...';
    return 'Ask me anything!';
  };

  const getStatusSubtext = () => {
    if (isListening) return 'Speak clearly and wait for the response';
    if (isSpeaking) return 'I\'m thinking and will respond shortly';
    return 'Tap the microphone to start';
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Voice Assistant</Text>
      </View>

      <View style={styles.voiceContainer}>
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity
            style={styles.voiceButton}
            onPress={handleVoiceButtonPress}
            disabled={isSpeaking}
          >
            <LinearGradient
              colors={getVoiceButtonColors()}
              style={styles.voiceButtonInner}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons
                name={isListening ? 'mic' : isSpeaking ? 'volume-high' : 'mic-outline'}
                size={32}
                color="#FFFFFF"
                style={styles.voiceIcon}
              />
              <Text style={styles.voiceText}>{getVoiceButtonText()}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusText}>{getStatusText()}</Text>
          <Text style={styles.statusSubtext}>{getStatusSubtext()}</Text>
        </View>

        {lastQuery && (
          <View style={styles.queryContainer}>
            <Text style={styles.queryLabel}>Your Question:</Text>
            <Text style={styles.queryText}>{lastQuery}</Text>
          </View>
        )}

        {lastResponse && (
          <View style={styles.responseContainer}>
            <Text style={styles.responseLabel}>AI Response:</Text>
            <Text style={styles.responseText}>{lastResponse}</Text>
          </View>
        )}
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            speak("What's the weather like today?");
          }}
        >
          <Ionicons name="partly-sunny" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            speak("What's on my calendar today?");
          }}
        >
          <Ionicons name="calendar" size={24} color="#FFFFFF" />
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.quickActionButton}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            speak("Set a reminder for 3 PM");
          }}
        >
          <Ionicons name="alarm" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default VoiceAssistantScreen;
