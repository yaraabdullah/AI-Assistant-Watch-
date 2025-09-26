import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { apiService } from '../services/apiService';
import { DashboardData } from '../types/navigation';

const HomeScreen: React.FC = () => {
  const { colors } = useTheme();
  const { user } = useAuth();
  const { sendMessage } = useSocket();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);
      const data = await apiService.getDashboard();
      setDashboardData(data);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      Alert.alert('Error', 'Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadDashboardData();
    setRefreshing(false);
  };

  const handleQuickAction = (actionId: string) => {
    switch (actionId) {
      case 'start-meeting':
        // Navigate to meeting start
        Alert.alert('Start Meeting', 'Starting meeting recording...');
        break;
      case 'ask-ai':
        // Navigate to voice copilot
        Alert.alert('Ask AI', 'Opening voice copilot...');
        break;
      case 'schedule':
        // Navigate to calendar
        Alert.alert('Schedule', 'Opening calendar...');
        break;
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      padding: 20,
      paddingTop: 60,
      backgroundColor: colors.primary,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: 'white',
      marginBottom: 5,
    },
    headerSubtitle: {
      fontSize: 16,
      color: 'rgba(255, 255, 255, 0.8)',
    },
    content: {
      flex: 1,
      padding: 20,
    },
    section: {
      marginBottom: 30,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 15,
    },
    weatherCard: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 20,
      marginBottom: 15,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    weatherInfo: {
      flex: 1,
    },
    weatherTemp: {
      fontSize: 32,
      fontWeight: 'bold',
      color: colors.text,
    },
    weatherCondition: {
      fontSize: 16,
      color: colors.textSecondary,
      marginTop: 5,
    },
    weatherLocation: {
      fontSize: 14,
      color: colors.textSecondary,
      marginTop: 2,
    },
    goldPriceCard: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 20,
      marginBottom: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    goldPrice: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
    },
    goldChange: {
      fontSize: 14,
      color: colors.success,
      marginTop: 5,
    },
    quickActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    quickActionButton: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 20,
      alignItems: 'center',
      flex: 1,
      marginHorizontal: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    quickActionIcon: {
      marginBottom: 10,
    },
    quickActionText: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.text,
      textAlign: 'center',
    },
    meetingsList: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    meetingItem: {
      paddingVertical: 10,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    meetingTitle: {
      fontSize: 16,
      fontWeight: '500',
      color: colors.text,
    },
    meetingTime: {
      fontSize: 14,
      color: colors.textSecondary,
      marginTop: 2,
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 40,
    },
    emptyStateText: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: colors.text }}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}, {user?.firstName}
        </Text>
        <Text style={styles.headerSubtitle}>
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Text>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Weather Card */}
        {dashboardData?.weather && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Weather</Text>
            <View style={styles.weatherCard}>
              <View style={styles.weatherInfo}>
                <Text style={styles.weatherTemp}>
                  {dashboardData.weather.temperature}°C
                </Text>
                <Text style={styles.weatherCondition}>
                  {dashboardData.weather.condition}
                </Text>
                <Text style={styles.weatherLocation}>
                  {dashboardData.weather.location}
                </Text>
              </View>
              <Ionicons name="partly-sunny" size={48} color={colors.primary} />
            </View>
          </View>
        )}

        {/* Gold Price Card */}
        {dashboardData?.goldPrice && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Gold Price</Text>
            <View style={styles.goldPriceCard}>
              <Text style={styles.goldPrice}>
                ${dashboardData.goldPrice.price.toFixed(2)}
              </Text>
              <Text style={styles.goldChange}>
                {dashboardData.goldPrice.change > 0 ? '+' : ''}
                {dashboardData.goldPrice.change} ({dashboardData.goldPrice.changePercent}%)
              </Text>
            </View>
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            {dashboardData?.quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickActionButton}
                onPress={() => handleQuickAction(action.id)}
              >
                <Ionicons
                  name={action.icon as any}
                  size={32}
                  color={colors.primary}
                  style={styles.quickActionIcon}
                />
                <Text style={styles.quickActionText}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Today's Meetings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Meetings</Text>
          <View style={styles.meetingsList}>
            {dashboardData?.meetings && dashboardData.meetings.length > 0 ? (
              dashboardData.meetings.map((meeting) => (
                <View key={meeting.id} style={styles.meetingItem}>
                  <Text style={styles.meetingTitle}>{meeting.title}</Text>
                  <Text style={styles.meetingTime}>
                    {new Date(meeting.startTime).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })} - {new Date(meeting.endTime).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </Text>
                </View>
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>No meetings scheduled for today</Text>
              </View>
            )}
          </View>
        </View>

        {/* AI News */}
        {dashboardData?.aiNews && dashboardData.aiNews.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>AI News</Text>
            {dashboardData.aiNews.map((news, index) => (
              <View key={index} style={styles.weatherCard}>
                <Text style={styles.meetingTitle}>{news.title}</Text>
                <Text style={styles.meetingTime}>{news.summary}</Text>
                <Text style={[styles.meetingTime, { fontSize: 12, marginTop: 5 }]}>
                  {news.source} • {new Date(news.publishedAt).toLocaleDateString()}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
