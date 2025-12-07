import { ScrollView, Pressable, Text } from 'react-native';
import { CATEGORIES, CategoryFilter } from '@/types';
import * as Haptics from 'expo-haptics';

interface CategoryChipsProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function CategoryChips({
  selectedCategory,
  onSelectCategory,
}: CategoryChipsProps) {
  const handlePress = (categoryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelectCategory(categoryId);
  };

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}
      className="py-3"
    >
      {CATEGORIES.map((category) => {
        const isSelected = selectedCategory === category.id;
        return (
          <Pressable
            key={category.id}
            onPress={() => handlePress(category.id)}
            className={`px-4 py-1.5 rounded-full border ${
              isSelected
                ? 'bg-cyan-500 border-cyan-500'
                : 'bg-white border-gray-200'
            }`}
          >
            <Text
              className={`text-[13px] font-medium ${
                isSelected ? 'text-white' : 'text-gray-600'
              }`}
            >
              {category.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
