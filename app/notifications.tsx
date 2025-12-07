import { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Zap, Heart, MessageCircle, Check, Bell } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BottomTabBar } from '@/components/navigation/BottomTabBar';
import { Avatar } from '@/components/ui/Avatar';

interface Notification {
  id: string;
  type: 'reveal' | 'like' | 'comment' | 'confirm' | 'reminder';
  title: string;
  message: string;
  timestamp: string;
  avatar?: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'reveal',
    title: 'Boom! Your prediction is live',
    message: 'Your prediction about Bitcoin has been revealed.',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'like',
    title: 'New likes',
    message: 'cryptowizard and 12 others liked your prediction.',
    timestamp: '3 hours ago',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    read: false,
  },
  {
    id: '3',
    type: 'confirm',
    title: 'Prediction confirmed!',
    message: 'sportsguru confirmed your Lakers prediction.',
    timestamp: '5 hours ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    read: true,
  },
  {
    id: '4',
    type: 'reminder',
    title: 'Your prediction goes live in 1 hour',
    message: 'Get ready! Your Apple AR glasses prediction drops soon.',
    timestamp: '1 day ago',
    read: true,
  },
  {
    id: '5',
    type: 'comment',
    title: 'New comment',
    message: 'techprophet commented on your prediction.',
    timestamp: '2 days ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    read: true,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'home' | 'vault' | 'create' | 'notifications' | 'profile'>('notifications');

  const handleTabPress = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      router.push('/');
    } else if (tab === 'vault') {
      router.push('/vault');
    } else if (tab === 'profile') {
      router.push('/profile');
    }
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'reveal':
        return <Zap size={20} color="#06B6D4" fill="#06B6D4" />;
      case 'like':
        return <Heart size={20} color="#EF4444" fill="#EF4444" />;
      case 'comment':
        return <MessageCircle size={20} color="#06B6D4" />;
      case 'confirm':
        return <Check size={20} color="#22C55E" />;
      case 'reminder':
        return <Bell size={20} color="#F59E0B" />;
    }
  };

  const renderNotification = ({ item, index }: { item: Notification; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50).duration(300)}>
      <Pressable
        className={`flex-row items-start p-4 border-b border-gray-100 ${
          !item.read ? 'bg-cyan-50/30' : 'bg-white'
        }`}
      >
        <View className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center mr-3">
          {item.avatar ? (
            <Avatar uri={item.avatar} size="md" />
          ) : (
            getNotificationIcon(item.type)
          )}
        </View>
        <View className="flex-1">
          <Text className="text-sm font-semibold text-gray-900 mb-0.5">
            {item.title}
          </Text>
          <Text className="text-sm text-gray-600 mb-1">{item.message}</Text>
          <Text className="text-xs text-gray-400">{item.timestamp}</Text>
        </View>
        {!item.read && (
          <View className="w-2 h-2 rounded-full bg-cyan-500 mt-2" />
        )}
      </Pressable>
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="px-4 py-3 border-b border-gray-100 flex-row items-center">
        <Pressable onPress={() => router.back()} className="p-2 -ml-2 mr-2">
          <ArrowLeft size={24} color="#18181B" />
        </Pressable>
        <Text className="text-xl font-bold text-gray-900">Notifications</Text>
      </View>

      {/* Notifications List */}
      <FlatList
        data={mockNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotification}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20">
            <Bell size={48} color="#D1D5DB" />
            <Text className="text-lg font-semibold text-gray-900 mt-4 mb-2">
              No notifications yet
            </Text>
            <Text className="text-sm text-gray-500 text-center">
              We'll notify you when something happens
            </Text>
          </View>
        }
      />

      {/* Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}
