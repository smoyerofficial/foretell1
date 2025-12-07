import { View, Text } from 'react-native';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'amber' | 'accent';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const variantClasses = {
    default: 'bg-gray-100',
    amber: 'bg-amber-100',
    accent: 'bg-cyan-100',
  };

  const textClasses = {
    default: 'text-gray-600',
    amber: 'text-amber-700',
    accent: 'text-cyan-700',
  };

  return (
    <View className={`px-2 py-1 rounded-full ${variantClasses[variant]}`}>
      <Text className={`text-xs font-medium ${textClasses[variant]}`}>
        {children}
      </Text>
    </View>
  );
}
