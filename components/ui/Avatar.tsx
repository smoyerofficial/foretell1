import { Image, View } from 'react-native';

interface AvatarProps {
  uri: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ uri, size = 'md' }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <View className={`${sizeClasses[size]} rounded-full overflow-hidden bg-gray-200`}>
      <Image
        source={{ uri }}
        className="w-full h-full"
        resizeMode="cover"
      />
    </View>
  );
}
