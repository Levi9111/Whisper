import { Ionicons } from '@expo/vector-icons';

import { Pressable, Text, View } from 'react-native';

import { Image } from 'expo-image';

import { User } from '@/types';

type UserItemProps = {
  user: User;
  isOnline: boolean;
  onPress: () => void;
};

const UserItem = ({ user, isOnline, onPress }: UserItemProps) => {
  return (
    <Pressable
      className='flex-row items-center py-3 active:opacity-70'
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.7 : 1,
      })}
    >
      {/* Avatar with Online Indicator */}
      <View className='relative mr-3'>
        <Image
          source={{ uri: user.avatar }}
          style={{
            width: 52,
            height: 52,
            borderRadius: 999,
          }}
          contentFit='cover'
          transition={200}
        />

        {/* Online Status Badge */}
        {isOnline && (
          <View className='absolute bottom-0 right-0 size-4 bg-green-500 rounded-full border-2 border-surface' />
        )}
      </View>

      {/* User Info */}
      <View className='flex-1 border-b border-surface-light pb-3'>
        <View className='flex-row items-center gap-2 mb-0.5'>
          <Text
            className='text-foreground font-semibold text-base'
            numberOfLines={1}
            style={{ flex: 1 }}
          >
            {user.name}
          </Text>

          {/* Online Badge (optional alternative) */}
          {isOnline && (
            <View className='bg-green-500/20 px-2 py-0.5 rounded-full'>
              <Text className='text-green-500 text-xs font-medium'>Online</Text>
            </View>
          )}
        </View>

        {/* Email */}
        <Text className='text-subtle-foreground text-sm' numberOfLines={1}>
          {user.email}
        </Text>
      </View>

      <Ionicons name='chevron-forward' size={18} color='#6B6B70' />
    </Pressable>
  );
};

export default UserItem;
