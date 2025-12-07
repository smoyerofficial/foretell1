import { View, Text, Pressable } from 'react-native';
import { Heart, Check, X, MessageCircle, Share2 } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';

interface EngagementBarProps {
  likes: number;
  confirms: number;
  denies: number;
  comments: number;
  isLiked?: boolean;
  isConfirmed?: boolean;
  isDenied?: boolean;
  isRevealed: boolean;
  onLike?: () => void;
  onConfirm?: () => void;
  onDeny?: () => void;
  onComment?: () => void;
  onShare?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function EngagementButton({
  icon: Icon,
  count,
  isActive,
  activeColor,
  onPress,
  disabled,
}: {
  icon: typeof Heart;
  count: number;
  isActive?: boolean;
  activeColor: string;
  onPress?: () => void;
  disabled?: boolean;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (disabled) return;
    scale.value = withSequence(
      withSpring(0.9, { damping: 10 }),
      withSpring(1, { damping: 10 })
    );
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={animatedStyle}
      className="flex-row items-center"
      disabled={disabled}
    >
      <Icon
        size={18}
        color={isActive ? activeColor : '#71717A'}
        fill={isActive ? activeColor : 'transparent'}
      />
      {count > 0 && (
        <Text
          className={`ml-1.5 text-xs ${
            isActive ? 'font-semibold' : 'font-medium'
          }`}
          style={{ color: isActive ? activeColor : '#71717A' }}
        >
          {count}
        </Text>
      )}
    </AnimatedPressable>
  );
}

export function EngagementBar({
  likes,
  confirms,
  denies,
  comments,
  isLiked,
  isConfirmed,
  isDenied,
  isRevealed,
  onLike,
  onConfirm,
  onDeny,
  onComment,
  onShare,
}: EngagementBarProps) {
  return (
    <View className="flex-row items-center justify-between pt-3 mt-3 border-t border-gray-100">
      <View className="flex-row items-center space-x-6">
        <EngagementButton
          icon={Heart}
          count={likes}
          isActive={isLiked}
          activeColor="#EF4444"
          onPress={onLike}
        />
        {isRevealed && (
          <>
            <EngagementButton
              icon={Check}
              count={confirms}
              isActive={isConfirmed}
              activeColor="#22C55E"
              onPress={onConfirm}
            />
            <EngagementButton
              icon={X}
              count={denies}
              isActive={isDenied}
              activeColor="#EF4444"
              onPress={onDeny}
            />
          </>
        )}
        <EngagementButton
          icon={MessageCircle}
          count={comments}
          isActive={false}
          activeColor="#06B6D4"
          onPress={onComment}
        />
      </View>
      <Pressable onPress={onShare} className="p-1">
        <Share2 size={18} color="#71717A" />
      </Pressable>
    </View>
  );
}
