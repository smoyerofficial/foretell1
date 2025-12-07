import { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Zap, Calendar, Check, X, Settings } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { BottomTabBar } from '@/components/navigation/BottomTabBar';

const currentUser = {
  id: 'current-user',
  username: 'you',
  displayName: 'Your Name',
  avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=200&q=80',
  predictorScore: 847,
  bio: 'Making predictions and proving them right. 🎯',
  stats: {
    predictions: 42,
    confirmed: 28,
    denied: 8,
    pending: 6,
  },
  joinedDate: 'January 2024',
};

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'home' | 'vault' | 'create' | 'notifications' | 'profile'>('profile');

  const handleTabPress = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      router.push('/');
    } else if (tab === 'vault') {
      router.push('/vault');
    } else if (tab === 'notifications') {
      router.push('/notifications');
    }
  };

  const accuracyRate = Math.round(
    (currentUser.stats.confirmed / (currentUser.stats.confirmed + currentUser.stats.denied)) * 100
  );

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAF9]" edges={['top']}>
      {/* Header */}
      <View className="px-4 py-3 border-b border-gray-100 bg-white flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Pressable onPress={() => router.back()} className="p-2 -ml-2 mr-2">
            <ArrowLeft size={24} color="#18181B" />
          </Pressable>
          <Text className="text-xl font-bold text-gray-900">Profile</Text>
        </View>
        <Pressable className="p-2 -mr-2">
          <Settings size={24} color="#71717A" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <Animated.View
          entering={FadeInDown.duration(300)}
          className="bg-white px-4 py-6 items-center border-b border-gray-100"
        >
          <View className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 mb-4">
            <Image
              source={{ uri: currentUser.avatar }}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
          <Text className="text-xl font-bold text-gray-900 mb-1">
            {currentUser.displayName}
          </Text>
          <Text className="text-sm text-gray-500 mb-3">@{currentUser.username}</Text>
          
          {/* Predictor Score Badge */}
          <View className="flex-row items-center px-3 py-1.5 bg-cyan-50 rounded-full mb-4">
            <Zap size={16} color="#06B6D4" fill="#06B6D4" />
            <Text className="text-sm font-semibold text-cyan-600 ml-1">
              {currentUser.predictorScore} Predictor Score
            </Text>
          </View>

          <Text className="text-sm text-gray-600 text-center mb-3">
            {currentUser.bio}
          </Text>

          <View className="flex-row items-center">
            <Calendar size={14} color="#71717A" />
            <Text className="text-xs text-gray-500 ml-1">
              Joined {currentUser.joinedDate}
            </Text>
          </View>
        </Animated.View>

        {/* Stats Grid */}
        <Animated.View
          entering={FadeInDown.delay(100).duration(300)}
          className="bg-white mx-4 mt-4 rounded-xl border border-gray-200 overflow-hidden"
        >
          <View className="flex-row">
            <View className="flex-1 p-4 items-center border-r border-gray-100">
              <Text className="text-2xl font-bold text-gray-900">
                {currentUser.stats.predictions}
              </Text>
              <Text className="text-xs text-gray-500 mt-1">Predictions</Text>
            </View>
            <View className="flex-1 p-4 items-center border-r border-gray-100">
              <Text className="text-2xl font-bold text-green-600">
                {currentUser.stats.confirmed}
              </Text>
              <Text className="text-xs text-gray-500 mt-1">Confirmed</Text>
            </View>
            <View className="flex-1 p-4 items-center">
              <Text className="text-2xl font-bold text-red-500">
                {currentUser.stats.denied}
              </Text>
              <Text className="text-xs text-gray-500 mt-1">Denied</Text>
            </View>
          </View>
        </Animated.View>

        {/* Accuracy Card */}
        <Animated.View
          entering={FadeInDown.delay(150).duration(300)}
          className="bg-white mx-4 mt-4 rounded-xl border border-gray-200 p-4"
        >
          <Text className="text-sm font-semibold text-gray-900 mb-3">
            Prediction Accuracy
          </Text>
          <View className="flex-row items-center">
            <View className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden mr-3">
              <View
                className="h-full bg-cyan-500 rounded-full"
                style={{ width: `${accuracyRate}%` }}
              />
            </View>
            <Text className="text-lg font-bold text-cyan-600">{accuracyRate}%</Text>
          </View>
          <View className="flex-row items-center justify-between mt-3">
            <View className="flex-row items-center">
              <Check size={14} color="#22C55E" />
              <Text className="text-xs text-gray-500 ml-1">
                {currentUser.stats.confirmed} confirmed
              </Text>
            </View>
            <View className="flex-row items-center">
              <X size={14} color="#EF4444" />
              <Text className="text-xs text-gray-500 ml-1">
                {currentUser.stats.denied} denied
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Pending Predictions */}
        <Animated.View
          entering={FadeInDown.delay(200).duration(300)}
          className="bg-white mx-4 mt-4 rounded-xl border border-gray-200 p-4"
        >
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-sm font-semibold text-gray-900">
                Pending Predictions
              </Text>
              <Text className="text-xs text-gray-500 mt-0.5">
                Waiting to be revealed
              </Text>
            </View>
            <View className="px-3 py-1.5 bg-amber-100 rounded-full">
              <Text className="text-sm font-semibold text-amber-700">
                {currentUser.stats.pending}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View
          entering={FadeInDown.delay(250).duration(300)}
          className="mx-4 mt-4 space-y-3"
        >
          <Pressable className="bg-white rounded-xl border border-gray-200 p-4 flex-row items-center justify-between">
            <Text className="text-sm font-medium text-gray-900">
              Edit Profile
            </Text>
            <ArrowLeft size={20} color="#71717A" style={{ transform: [{ rotate: '180deg' }] }} />
          </Pressable>
          <Pressable className="bg-white rounded-xl border border-gray-200 p-4 flex-row items-center justify-between mt-3">
            <Text className="text-sm font-medium text-gray-900">
              Notification Settings
            </Text>
            <ArrowLeft size={20} color="#71717A" style={{ transform: [{ rotate: '180deg' }] }} />
          </Pressable>
          <Pressable className="bg-white rounded-xl border border-gray-200 p-4 flex-row items-center justify-between mt-3">
            <Text className="text-sm font-medium text-red-500">
              Sign Out
            </Text>
            <ArrowLeft size={20} color="#EF4444" style={{ transform: [{ rotate: '180deg' }] }} />
          </Pressable>
        </Animated.View>
      </ScrollView>

      {/* Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}
