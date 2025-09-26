import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { VoiceProvider } from './src/contexts/VoiceContext';
import { MeetingProvider } from './src/contexts/MeetingContext';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import VoiceAssistantScreen from './src/screens/VoiceAssistantScreen';
import MeetingScreen from './src/screens/MeetingScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const { width, height } = Dimensions.get('window');

function AppContent() {
  const { user, isLoading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState('home');

  useEffect(() => {
    // Initialize haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={['#000000', '#1a1a1a']}
          style={styles.gradient}
        >
          <Text style={styles.loadingText}>AI Assistant Watch</Text>
          <Text style={styles.loadingSubtext}>Initializing...</Text>
        </LinearGradient>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.container}>
        <LinearGradient
          colors={['#000000', '#1a1a1a']}
          style={styles.gradient}
        >
          <Text style={styles.errorText}>Please connect to mobile app</Text>
          <Text style={styles.errorSubtext}>Open the mobile app to pair your watch</Text>
        </LinearGradient>
      </View>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'voice':
        return <VoiceAssistantScreen onBack={() => setCurrentScreen('home')} />;
      case 'meeting':
        return <MeetingScreen onBack={() => setCurrentScreen('home')} />;
      case 'settings':
        return <SettingsScreen onBack={() => setCurrentScreen('home')} />;
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#000000', '#1a1a1a']}
        style={styles.gradient}
      >
        {renderScreen()}
      </LinearGradient>
    </View>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <VoiceProvider>
        <MeetingProvider>
          <AppContent />
        </MeetingProvider>
      </VoiceProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  loadingSubtext: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FF6B6B',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#CCCCCC',
    textAlign: 'center',
  },
});
