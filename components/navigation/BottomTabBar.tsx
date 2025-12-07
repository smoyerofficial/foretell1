import { View, Pressable, Text } from 'react-native';
import { Home, Archive, PlusCircle, Bell, User } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

type TabId = 'home' | 'vault' | 'create' | 'notifications' | 'profile';

interface BottomTabBarProps {
  activeTab: TabId;
  onTabPress: (tab: TabId) => void;
}

const tabs: { id: TabId; icon: typeof Home; label: string }[] = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'vault', icon: Archive, label: 'Vault' },
  { id: 'create', icon: PlusCircle, label: 'Create' },
  { id: 'notifications', icon: Bell, label: 'Alerts' },
  { id: 'profile', icon: User, label: 'Profile' },
];

export function BottomTabBar({ activeTab, onTabPress }: BottomTabBarProps) {
  const handlePress = (tabId: TabId) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onTabPress(tabId);
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 flex-row items-center justify-around px-4 pb-4">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <Pressable
            key={tab.id}
            onPress={() => handlePress(tab.id)}
            className="items-center justify-center py-2 px-3"
          >
            <Icon
              size={24}
              color={isActive ? '#06B6D4' : '#71717A'}
              fill={isActive && tab.id !== 'create' ? '#06B6D4' : 'transparent'}
            />
            <Text
              className={`text-[10px] mt-1 ${
                isActive ? 'text-cyan-500 font-semibold' : 'text-gray-500'
              }`}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
