import { View, Text } from 'react-native';
import { Sparkles } from 'lucide-react-native';

export function EmptyState() {
  return (
    <View className="flex-1 items-center justify-center py-20 px-8">
      {/* Abstract geometric shapes */}
      <View className="relative w-32 h-32 mb-6">
        <View className="absolute top-0 left-4 w-16 h-16 bg-cyan-100 rounded-2xl rotate-12" />
        <View className="absolute bottom-0 right-4 w-12 h-12 bg-amber-100 rounded-xl -rotate-6" />
        <View className="absolute top-8 right-0 w-10 h-10 bg-gray-100 rounded-lg rotate-45" />
        <View className="absolute bottom-4 left-0 w-8 h-8 bg-cyan-200 rounded-full" />
        <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Sparkles size={32} color="#06B6D4" />
        </View>
      </View>
      
      <Text className="text-xl font-semibold text-gray-900 text-center mb-2">
        No predictions yet
      </Text>
      <Text className="text-sm text-gray-500 text-center leading-5">
        Be the first to call your shot.{'\n'}Tap the + button to make a prediction.
      </Text>
    </View>
  );
}
