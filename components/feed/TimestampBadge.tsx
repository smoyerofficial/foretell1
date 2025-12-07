import { View, Text, Pressable } from 'react-native';
import { Lock } from 'lucide-react-native';
import { formatDate, getTimeRemaining } from '@/data/mockData';

interface TimestampBadgeProps {
  createdAt: Date;
  scheduledAt: Date;
  isRevealed: boolean;
  isLocked: boolean;
  onPress?: () => void;
}

export function TimestampBadge({
  createdAt,
  scheduledAt,
  isRevealed,
  isLocked,
  onPress,
}: TimestampBadgeProps) {
  const timeRemaining = getTimeRemaining(scheduledAt);

  return (
    <Pressable onPress={onPress}>
      <View
        className={`flex-row items-center px-2.5 py-1 rounded-full ${
          isRevealed ? 'bg-gray-100' : 'bg-amber-100'
        }`}
      >
        {!isRevealed && isLocked && (
          <Lock size={10} color="#B45309" style={{ marginRight: 4 }} />
        )}
        <Text
          className={`text-[11px] font-medium tracking-wide ${
            isRevealed ? 'text-gray-600' : 'text-amber-700'
          }`}
          style={{ fontVariant: ['small-caps'] }}
        >
          {isRevealed
            ? `Foretold on ${formatDate(createdAt)}`
            : `Drops in ${timeRemaining}`}
        </Text>
      </View>
    </Pressable>
  );
}
