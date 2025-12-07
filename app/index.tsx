import { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { PredictionCard } from '@/components/feed/PredictionCard';
import { CategoryChips } from '@/components/feed/CategoryChips';
import { FloatingComposeButton } from '@/components/feed/FloatingComposeButton';
import { BottomTabBar } from '@/components/navigation/BottomTabBar';
import { ComposerModal } from '@/components/composer/ComposerModal';
import { EmptyState } from '@/components/feed/EmptyState';
import { mockPredictions } from '@/data/mockData';
import { Prediction } from '@/types';

export default function HomeScreen() {
  const router = useRouter();
  const [predictions, setPredictions] = useState<Prediction[]>(mockPredictions);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const [isComposerVisible, setIsComposerVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<'home' | 'vault' | 'create' | 'notifications' | 'profile'>('home');

  const filteredPredictions = selectedCategory === 'all'
    ? predictions
    : predictions.filter((p) => p.category === selectedCategory);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRefreshing(false);
  }, []);

  const handleLike = (id: string) => {
    setPredictions((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handleConfirm = (id: string) => {
    setPredictions((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              isConfirmed: !p.isConfirmed,
              isDenied: false,
              confirms: p.isConfirmed ? p.confirms - 1 : p.confirms + 1,
              denies: p.isDenied ? p.denies - 1 : p.denies,
            }
          : p
      )
    );
  };

  const handleDeny = (id: string) => {
    setPredictions((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              isDenied: !p.isDenied,
              isConfirmed: false,
              denies: p.isDenied ? p.denies - 1 : p.denies + 1,
              confirms: p.isConfirmed ? p.confirms - 1 : p.confirms,
            }
          : p
      )
    );
  };

  const handleTabPress = (tab: typeof activeTab) => {
    setActiveTab(tab);
    if (tab === 'create') {
      setIsComposerVisible(true);
    } else if (tab === 'vault') {
      router.push('/vault');
    } else if (tab === 'notifications') {
      router.push('/notifications');
    } else if (tab === 'profile') {
      router.push('/profile');
    }
  };

  const handleSubmitPrediction = (prediction: {
    text: string;
    category: string;
    scheduledAt: Date;
    visibility: string;
    isLocked: boolean;
  }) => {
    const newPrediction: Prediction = {
      id: String(Date.now()),
      user: {
        id: 'current-user',
        username: 'you',
        displayName: 'You',
        avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&q=80',
        predictorScore: 100,
      },
      text: prediction.text,
      category: prediction.category as Prediction['category'],
      createdAt: new Date(),
      scheduledAt: prediction.scheduledAt,
      isRevealed: false,
      isLocked: prediction.isLocked,
      visibility: prediction.visibility as Prediction['visibility'],
      likes: 0,
      confirms: 0,
      denies: 0,
      comments: 0,
    };
    setPredictions((prev) => [newPrediction, ...prev]);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FAFAF9]" edges={['top']}>
      {/* Header */}
      <View className="px-4 py-3 border-b border-gray-100 bg-white">
        <Text className="text-2xl font-bold text-gray-900">Foretell</Text>
        <Text className="text-xs text-gray-500 mt-0.5">
          Say it now. Prove it later.
        </Text>
      </View>

      {/* Category Chips */}
      <View className="bg-white border-b border-gray-100">
        <CategoryChips
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </View>

      {/* Feed */}
      <FlatList
        data={filteredPredictions}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <PredictionCard
            prediction={item}
            index={index}
            onPress={() => router.push(`/prediction/${item.id}`)}
            onLike={() => handleLike(item.id)}
            onConfirm={() => handleConfirm(item.id)}
            onDeny={() => handleDeny(item.id)}
            onComment={() => router.push(`/prediction/${item.id}`)}
            onShare={() => {}}
          />
        )}
        contentContainerStyle={{
          padding: 16,
          paddingBottom: 100,
          gap: 12,
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#06B6D4"
            colors={['#06B6D4']}
          />
        }
        ListEmptyComponent={<EmptyState />}
      />

      {/* Floating Compose Button */}
      <FloatingComposeButton onPress={() => setIsComposerVisible(true)} />

      {/* Bottom Tab Bar */}
      <BottomTabBar activeTab={activeTab} onTabPress={handleTabPress} />

      {/* Composer Modal */}
      <ComposerModal
        visible={isComposerVisible}
        onClose={() => setIsComposerVisible(false)}
        onSubmit={handleSubmitPrediction}
      />
    </SafeAreaView>
  );
}
