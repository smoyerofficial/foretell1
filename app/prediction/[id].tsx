import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { X, Zap, Send, Lock } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Avatar } from '@/components/ui/Avatar';
import { TimestampBadge } from '@/components/feed/TimestampBadge';
import { EngagementBar } from '@/components/feed/EngagementBar';
import { mockPredictions, formatDate } from '@/data/mockData';

interface Comment {
  id: string;
  user: {
    username: string;
    displayName: string;
    avatar: string;
  };
  text: string;
  timestamp: string;
}

const mockComments: Comment[] = [
  {
    id: '1',
    user: {
      username: 'cryptowizard',
      displayName: 'Crypto Wizard',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    },
    text: 'Bold prediction! I think you might be right on this one.',
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    user: {
      username: 'sportsguru',
      displayName: 'Sports Guru',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    },
    text: 'Interesting take. Time will tell!',
    timestamp: '1 hour ago',
  },
];

export default function PredictionDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(mockComments);

  const prediction = mockPredictions.find((p) => p.id === id);

  if (!prediction) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-500">Prediction not found</Text>
      </SafeAreaView>
    );
  }

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handleSendComment = () => {
    if (!commentText.trim()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newComment: Comment = {
      id: String(Date.now()),
      user: {
        username: 'you',
        displayName: 'You',
        avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&q=80',
      },
      text: commentText.trim(),
      timestamp: 'Just now',
    };
    setComments((prev) => [...prev, newComment]);
    setCommentText('');
  };

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100">
          <Text className="text-lg font-semibold text-gray-900">Prediction</Text>
          <Pressable onPress={handleClose} className="p-2 -mr-2">
            <X size={24} color="#71717A" />
          </Pressable>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Prediction Content */}
          <Animated.View
            entering={FadeInDown.duration(300)}
            className="p-4 border-b border-gray-100"
          >
            {/* Author */}
            <View className="flex-row items-center mb-4">
              <Avatar uri={prediction.user.avatar} size="lg" />
              <View className="ml-3 flex-1">
                <View className="flex-row items-center">
                  <Text className="text-base font-semibold text-gray-900">
                    {prediction.user.displayName}
                  </Text>
                  <View className="flex-row items-center ml-2 px-1.5 py-0.5 bg-cyan-50 rounded">
                    <Zap size={10} color="#06B6D4" fill="#06B6D4" />
                    <Text className="text-[10px] font-medium text-cyan-600 ml-0.5">
                      {prediction.user.predictorScore}
                    </Text>
                  </View>
                </View>
                <Text className="text-sm text-gray-500">
                  @{prediction.user.username}
                </Text>
              </View>
            </View>

            {/* Prediction Text */}
            <Text className="text-lg text-gray-900 leading-7 mb-4">
              {prediction.text}
            </Text>

            {/* Timestamp Badge */}
            <View className="flex-row items-center mb-4">
              <TimestampBadge
                createdAt={prediction.createdAt}
                scheduledAt={prediction.scheduledAt}
                isRevealed={prediction.isRevealed}
                isLocked={prediction.isLocked}
              />
              {prediction.isLocked && !prediction.isRevealed && (
                <View className="flex-row items-center ml-3">
                  <Lock size={12} color="#71717A" />
                  <Text className="text-xs text-gray-500 ml-1">Locked</Text>
                </View>
              )}
            </View>

            {/* Category & Dates */}
            <View className="flex-row items-center justify-between mb-4">
              <View className="px-2 py-0.5 bg-gray-50 rounded-full">
                <Text className="text-xs text-gray-500 capitalize">
                  {prediction.category.replace('-', ' ')}
                </Text>
              </View>
              <Text className="text-xs text-gray-400">
                Created {formatDate(prediction.createdAt)}
              </Text>
            </View>

            {/* Engagement */}
            <EngagementBar
              likes={prediction.likes}
              confirms={prediction.confirms}
              denies={prediction.denies}
              comments={prediction.comments}
              isRevealed={prediction.isRevealed}
            />
          </Animated.View>

          {/* Comments Section */}
          <View className="px-4 py-3">
            <Text className="text-sm font-semibold text-gray-900 mb-4">
              Comments ({comments.length})
            </Text>

            {comments.map((comment, index) => (
              <Animated.View
                key={comment.id}
                entering={FadeInDown.delay(index * 50).duration(300)}
                className="flex-row mb-4"
              >
                <Avatar uri={comment.user.avatar} size="sm" />
                <View className="flex-1 ml-3">
                  <View className="flex-row items-center mb-1">
                    <Text className="text-sm font-semibold text-gray-900">
                      {comment.user.displayName}
                    </Text>
                    <Text className="text-xs text-gray-400 ml-2">
                      {comment.timestamp}
                    </Text>
                  </View>
                  <Text className="text-sm text-gray-700">{comment.text}</Text>
                </View>
              </Animated.View>
            ))}
          </View>
        </ScrollView>

        {/* Comment Input */}
        <View className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3">
          <View className="flex-row items-center bg-gray-50 rounded-full px-4 py-2">
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Add a comment..."
              placeholderTextColor="#9CA3AF"
              className="flex-1 text-sm text-gray-900"
            />
            <Pressable
              onPress={handleSendComment}
              disabled={!commentText.trim()}
              className={`p-2 rounded-full ${
                commentText.trim() ? 'bg-cyan-500' : 'bg-gray-200'
              }`}
            >
              <Send
                size={16}
                color={commentText.trim() ? 'white' : '#9CA3AF'}
              />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
