import { useState } from 'react';
import { View, Text, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ArrowLeft, Lock, Unlock, Clock } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { mockPredictions, getTimeRemaining, formatDate } from '@/data/mockData';
import { Prediction } from '@/types';
import { BottomTabBar } from '@/components/navigation/BottomTabBar';

export default function VaultScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'home' | 'vault' | 'create' | 'notifications' | 'profile'>('vault');
  
  // Filter to show only unrevealed predictions (user's vault)
  const vaultPredictions = mockPredictions.filter((p) => !p.isRevealed);

  const handleTabPress = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab === 'home') {
      router.push('/');
    } else if (tab === 'notifications') {
      router.push('/notifications');
    } else if (tab === 'profile') {
      router.push('/profile');
    }
  };

  const renderVaultItem = ({ item, index }: { item: Prediction; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50).duration(300)}>
      <Pressable
        onPress={() => router.push(`/prediction/${item.id}`)}
        className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm"
      >
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-1 mr-3">
            <Text className="text-[15px] text-gray-900 leading-6" numberOfLines={2}>
              {item.text}
            </Text>
          </View>
          <View className={`p-2 rounded-full ${item.isLocked ? 'bg-amber-100' : 'bg-gray-100'}`}>
            {item.isLocked ? (
              <Lock size={16} color="#B45309" />
            ) : (
              <Unlock size={16} color="#71717A" />
            )}
          </View>
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Clock size={14} color="#71717A" />
            <Text className="text-xs text-gray-500 ml-1.5">
              Drops in {getTimeRemaining(item.scheduledAt)}
            </Text>
          </View>
          <View className="px-2 py-0.5 bg-gray-50 rounded-full">
            <Text className="text-[11px] text-gray-500 capitalize">
              {item.category.replace('-', ' ')}
            </Text>
          </View>
        </View>

        <View className="mt-3 pt-3 border-t border-gray-100">
          <Text className="text-[11px] text-gray-400">
            Created {formatDate(item.createdAt)} • Reveals {formatDate(item.scheduledAt)}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAF9]" edges={['top']}>
      {/* Header */}
      <View className="px-4 py-3 border-b border-gray-100 bg-white flex-row items-center">
        <Pressable onPress={() => router.back()} className="p-2 -ml-2 mr-2">
          <ArrowLeft size={24} color="#18181B" />
        </Pressable>
        <View>
          <Text className="text-xl font-bold text-gray-900">Your Vault</Text>
          <Text className="text-xs text-gray-500">
            {vaultPredictions.length} predictions waiting to drop
          </Text>
        </View>
      </View>

      {/* Vault List */}
      <FlatList
        data={vaultPredictions}
        keyExtractor={(item) => item.id}
        renderItem={renderVaultItem}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 100,
          gap: 12,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center py-20">
            <Text className="text-lg font-semibold text-gray-900 mb-2">
              Your vault is empty
            </Text>
            <Text className="text-sm text-gray-500 text-center">
              Create a prediction to see it here
            </Text>
          </View>
        }
      />

      {/* Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />
    </SafeAreaView>
  );
}
