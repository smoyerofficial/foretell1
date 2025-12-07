import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { X, Calendar, Lock, Globe, Users, ChevronDown } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { CATEGORIES } from '@/types';

interface ComposerModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (prediction: {
    text: string;
    category: string;
    scheduledAt: Date;
    visibility: string;
    isLocked: boolean;
  }) => void;
}

const visibilityOptions = [
  { id: 'public', label: 'Public', icon: Globe },
  { id: 'friends', label: 'Friends Only', icon: Users },
  { id: 'private', label: 'Private', icon: Lock },
];

export function ComposerModal({ visible, onClose, onSubmit }: ComposerModalProps) {
  const [text, setText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('misc');
  const [visibility, setVisibility] = useState('public');
  const [isLocked, setIsLocked] = useState(true);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);

  const handleSubmit = () => {
    if (!text.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    onSubmit({
      text: text.trim(),
      category: selectedCategory,
      scheduledAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      visibility,
      isLocked,
    });
    setText('');
    onClose();
  };

  const handleClose = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 bg-white"
      >
        {/* Header */}
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-100">
          <Pressable onPress={handleClose} className="p-2 -ml-2">
            <X size={24} color="#71717A" />
          </Pressable>
          <Text className="text-lg font-semibold text-gray-900">
            New Prediction
          </Text>
          <Pressable
            onPress={handleSubmit}
            disabled={!text.trim()}
            className={`px-4 py-2 rounded-full ${
              text.trim() ? 'bg-cyan-500' : 'bg-gray-200'
            }`}
          >
            <Text
              className={`font-semibold ${
                text.trim() ? 'text-white' : 'text-gray-400'
              }`}
            >
              Post
            </Text>
          </Pressable>
        </View>

        <ScrollView className="flex-1 px-4 pt-4">
          {/* Text Input */}
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="What's your prediction?"
            placeholderTextColor="#9CA3AF"
            multiline
            maxLength={280}
            className="text-base text-gray-900 min-h-[120px]"
            style={{ textAlignVertical: 'top' }}
            autoFocus
          />

          {/* Character Count */}
          <Text className="text-xs text-gray-400 text-right mt-2">
            {text.length}/280
          </Text>

          {/* Options */}
          <View className="mt-6 space-y-4">
            {/* Category Selector */}
            <Pressable
              onPress={() => setShowCategoryPicker(!showCategoryPicker)}
              className="flex-row items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <View className="flex-row items-center">
                <Text className="text-sm text-gray-500 mr-2">Category</Text>
                <Text className="text-sm font-medium text-gray-900 capitalize">
                  {selectedCategory.replace('-', ' ')}
                </Text>
              </View>
              <ChevronDown size={20} color="#71717A" />
            </Pressable>

            {showCategoryPicker && (
              <View className="bg-gray-50 rounded-xl p-2">
                {CATEGORIES.filter((c) => c.id !== 'all').map((category) => (
                  <Pressable
                    key={category.id}
                    onPress={() => {
                      setSelectedCategory(category.id);
                      setShowCategoryPicker(false);
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    }}
                    className={`p-3 rounded-lg ${
                      selectedCategory === category.id ? 'bg-cyan-100' : ''
                    }`}
                  >
                    <Text
                      className={`text-sm ${
                        selectedCategory === category.id
                          ? 'text-cyan-700 font-medium'
                          : 'text-gray-700'
                      }`}
                    >
                      {category.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}

            {/* Schedule */}
            <View className="flex-row items-center justify-between p-4 bg-gray-50 rounded-xl">
              <View className="flex-row items-center">
                <Calendar size={20} color="#71717A" />
                <Text className="text-sm text-gray-500 ml-2">Reveal Date</Text>
              </View>
              <Text className="text-sm font-medium text-gray-900">
                In 1 week
              </Text>
            </View>

            {/* Visibility */}
            <View className="p-4 bg-gray-50 rounded-xl">
              <Text className="text-sm text-gray-500 mb-3">Visibility</Text>
              <View className="flex-row space-x-2">
                {visibilityOptions.map((option) => {
                  const Icon = option.icon;
                  const isSelected = visibility === option.id;
                  return (
                    <Pressable
                      key={option.id}
                      onPress={() => {
                        setVisibility(option.id);
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      }}
                      className={`flex-1 flex-row items-center justify-center py-2 rounded-lg border ${
                        isSelected
                          ? 'bg-cyan-50 border-cyan-500'
                          : 'bg-white border-gray-200'
                      }`}
                    >
                      <Icon
                        size={16}
                        color={isSelected ? '#06B6D4' : '#71717A'}
                      />
                      <Text
                        className={`text-xs ml-1 ${
                          isSelected
                            ? 'text-cyan-700 font-medium'
                            : 'text-gray-600'
                        }`}
                      >
                        {option.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* Lock Toggle */}
            <Pressable
              onPress={() => {
                setIsLocked(!isLocked);
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              className="flex-row items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <View className="flex-row items-center flex-1">
                <Lock size={20} color={isLocked ? '#F59E0B' : '#71717A'} />
                <View className="ml-3 flex-1">
                  <Text className="text-sm font-medium text-gray-900">
                    Lock Prediction
                  </Text>
                  <Text className="text-xs text-gray-500 mt-0.5">
                    Locked predictions can't be edited after posting
                  </Text>
                </View>
              </View>
              <View
                className={`w-12 h-7 rounded-full p-1 ${
                  isLocked ? 'bg-amber-500' : 'bg-gray-300'
                }`}
              >
                <View
                  className={`w-5 h-5 rounded-full bg-white ${
                    isLocked ? 'ml-auto' : ''
                  }`}
                />
              </View>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}
