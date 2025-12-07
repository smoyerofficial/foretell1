import { View, Text, Pressable } from 'react-native';
import { Zap } from 'lucide-react-native';
import Animated, {
  FadeInDown,
  useSharedValue,
  useAnimatedStyle,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Avatar } from '@/components/ui/Avatar';
import { TimestampBadge } from '@/components/feed/TimestampBadge';
import { EngagementBar } from '@/components/feed/EngagementBar';
import { Prediction } from '@/types';

interface PredictionCardProps {
  prediction: Prediction;
  index: number;
  onPress?: () => void;
  onLike?: () => void;
  onConfirm?: () => void;
  onDeny?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

export function PredictionCard({
  prediction,
  index,
  onPress,
  onLike,
  onConfirm,
  onDeny,
  onComment,
  onShare,
}: PredictionCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleLongPress = () => {
    scale.value = withSequence(
      withTiming(0.98, { duration: 100 }),
      withTiming(1, { duration: 100 })
    );
    // Context menu would open here
  };

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 50).duration(300)}
      style={animatedStyle}
    >
      <Pressable
        onPress={onPress}
        onLongPress={handleLongPress}
        className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm"
      >
        {/* Header */}
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-row items-center flex-1">
            <Avatar uri={prediction.user.avatar} size="md" />
            <View className="ml-3 flex-1">
              <View className="flex-row items-center">
                <Text className="text-sm font-semibold text-gray-900">
                  {prediction.user.displayName}
                </Text>
                <View className="flex-row items-center ml-2 px-1.5 py-0.5 bg-cyan-50 rounded">
                  <Zap size={10} color="#06B6D4" fill="#06B6D4" />
                  <Text className="text-[10px] font-medium text-cyan-600 ml-0.5">
                    {prediction.user.predictorScore}
                  </Text>
                </View>
              </View>
              <Text className="text-xs text-gray-500">
                @{prediction.user.username}
              </Text>
            </View>
          </View>
          <TimestampBadge
            createdAt={prediction.createdAt}
            scheduledAt={prediction.scheduledAt}
            isRevealed={prediction.isRevealed}
            isLocked={prediction.isLocked}
          />
        </View>

        {/* Content */}
        <Text className="text-[15px] text-gray-900 leading-6 mb-1">
          {prediction.text}
        </Text>

        {/* Category Tag */}
        <View className="flex-row mt-2">
          <View className="px-2 py-0.5 bg-gray-50 rounded-full">
            <Text className="text-[11px] text-gray-500 capitalize">
              {prediction.category.replace('-', ' ')}
            </Text>
          </View>
        </View>

        {/* Engagement */}
        <EngagementBar
          likes={prediction.likes}
          confirms={prediction.confirms}
          denies={prediction.denies}
          comments={prediction.comments}
          isLiked={prediction.isLiked}
          isConfirmed={prediction.isConfirmed}
          isDenied={prediction.isDenied}
          isRevealed={prediction.isRevealed}
          onLike={onLike}
          onConfirm={onConfirm}
          onDeny={onDeny}
          onComment={onComment}
          onShare={onShare}
        />
      </Pressable>
    </Animated.View>
  );
}
