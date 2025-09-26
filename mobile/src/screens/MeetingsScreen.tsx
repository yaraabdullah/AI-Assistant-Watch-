import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../contexts/ThemeContext';
import { apiService } from '../services/apiService';
import { Meeting } from '../types/navigation';

const MeetingsScreen: React.FC = () => {
  const { colors } = useTheme();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadMeetings();
  }, []);

  const loadMeetings = async () => {
    try {
      setIsLoading(true);
      const response = await apiService.getMeetings();
      setMeetings(response.meetings);
    } catch (error) {
      console.error('Failed to load meetings:', error);
      Alert.alert('Error', 'Failed to load meetings');
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMeetings();
    setRefreshing(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return colors.primary;
      case 'in_progress':
        return colors.warning;
      case 'completed':
        return colors.success;
      case 'cancelled':
        return colors.error;
      default:
        return colors.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'time-outline';
      case 'in_progress':
        return 'mic';
      case 'completed':
        return 'checkmark-circle';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'help-circle';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const renderMeetingItem = ({ item }: { item: Meeting }) => (
    <TouchableOpacity style={styles.meetingItem}>
      <View style={styles.meetingHeader}>
        <View style={styles.meetingInfo}>
          <Text style={styles.meetingTitle}>{item.title}</Text>
          <Text style={styles.meetingTime}>
            {formatDate(item.startTime)} • {formatTime(item.startTime)} - {formatTime(item.endTime)}
          </Text>
          {item.location && (
            <Text style={styles.meetingLocation}>
              <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
              {' '}{item.location}
            </Text>
          )}
        </View>
        <View style={styles.meetingStatus}>
          <Ionicons
            name={getStatusIcon(item.status) as any}
            size={20}
            color={getStatusColor(item.status)}
          />
        </View>
      </View>
      
      {item.description && (
        <Text style={styles.meetingDescription} numberOfLines={2}>
          {item.description}
        </Text>
      )}
      
      {item.participants.length > 0 && (
        <View style={styles.participantsContainer}>
          <Ionicons name="people-outline" size={14} color={colors.textSecondary} />
          <Text style={styles.participantsText}>
            {item.participants.length} participant{item.participants.length !== 1 ? 's' : ''}
          </Text>
        </View>
      )}
      
      {item.isRecorded && (
        <View style={styles.recordedBadge}>
          <Ionicons name="recording" size={12} color={colors.error} />
          <Text style={styles.recordedText}>Recorded</Text>
        </View>
      )}
    </TouchableOpacity>
  );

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
    },
    content: {
      flex: 1,
      padding: 20,
    },
    meetingItem: {
      backgroundColor: colors.surface,
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    meetingHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 8,
    },
    meetingInfo: {
      flex: 1,
    },
    meetingTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 4,
    },
    meetingTime: {
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 4,
    },
    meetingLocation: {
      fontSize: 14,
      color: colors.textSecondary,
    },
    meetingStatus: {
      marginLeft: 12,
    },
    meetingDescription: {
      fontSize: 14,
      color: colors.textSecondary,
      marginBottom: 8,
      lineHeight: 20,
    },
    participantsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    participantsText: {
      fontSize: 12,
      color: colors.textSecondary,
      marginLeft: 4,
    },
    recordedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      alignSelf: 'flex-start',
      backgroundColor: colors.error + '20',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
    },
    recordedText: {
      fontSize: 12,
      color: colors.error,
      marginLeft: 4,
      fontWeight: '500',
    },
    emptyState: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingVertical: 60,
    },
    emptyStateIcon: {
      marginBottom: 16,
    },
    emptyStateTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 8,
    },
    emptyStateText: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
      marginBottom: 24,
    },
    startMeetingButton: {
      backgroundColor: colors.primary,
      borderRadius: 12,
      paddingHorizontal: 24,
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
    },
    startMeetingText: {
      color: 'white',
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 8,
    },
  });

  if (isLoading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={{ color: colors.text }}>Loading meetings...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meetings</Text>
      </View>

      <View style={styles.content}>
        {meetings.length > 0 ? (
          <FlatList
            data={meetings}
            renderItem={renderMeetingItem}
            keyExtractor={(item) => item.id}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="mic-outline"
              size={64}
              color={colors.textSecondary}
              style={styles.emptyStateIcon}
            />
            <Text style={styles.emptyStateTitle}>No Meetings Yet</Text>
            <Text style={styles.emptyStateText}>
              Start recording your first meeting or schedule one in your calendar
            </Text>
            <TouchableOpacity style={styles.startMeetingButton}>
              <Ionicons name="mic" size={20} color="white" />
              <Text style={styles.startMeetingText}>Start Meeting</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default MeetingsScreen;
