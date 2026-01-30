import { formatDistanceToNow } from 'date-fns';

import { Pressable, Text, View } from 'react-native';

import { Image } from 'expo-image';

import { useSocketStore } from '@/lib/socket';
import { Chat } from '@/types';

const ChatItem = ({ chat, onPress }: { chat: Chat; onPress: () => void }) => {
  const { participants } = chat;
  const { onlineUsers, typingUsers, unreadChats } = useSocketStore();

  // Update these with actual logic from your store
  const isOnline = onlineUsers.has(participants._id);
  const isTyping = typingUsers.has(participants._id);
  const hasUnread = unreadChats.has(chat._id);

  return (
    <Pressable
      className='flex-row items-center py-3.5 px-1 -mx-1 rounded-xl active:bg-surface-light/50'
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      {/* Avatar with Online Status */}
      <View className='relative mr-3.5'>
        <Image
          source={participants?.avatar}
          style={{
            width: 56,
            height: 56,
            borderRadius: 999,
          }}
          contentFit='cover'
        />

        {/* Online Indicator */}
        {isOnline && (
          <View className='absolute bottom-0 right-0 size-4 bg-green-500 rounded-full border-[3px] border-surface shadow-sm' />
        )}
      </View>

      {/* Chat Info */}
      <View className='flex-1 border-b border-surface-light pb-3'>
        {/* Top Row - Name and Time */}
        <View className='flex-row items-center justify-between mb-1.5'>
          <Text
            className={`text-base font-semibold flex-1 mr-2 ${
              hasUnread ? 'text-primary' : 'text-foreground'
            }`}
            numberOfLines={1}
          >
            {participants.name}
          </Text>

          <View className='flex-row items-center gap-2'>
            {hasUnread && <View className='w-2 h-2 bg-primary rounded-full' />}

            <Text className='text-xs text-subtle-foreground'>
              {chat.lastMessageAt
                ? formatDistanceToNow(new Date(chat.lastMessageAt), {
                    addSuffix: false,
                  })
                : ''}
            </Text>
          </View>
        </View>

        {/* Bottom Row - Last Message or Typing */}
        <View className='flex-row items-center'>
          {isTyping ? (
            <View className='flex-row items-center gap-1.5'>
              <View className='flex-row gap-1'>
                <View className='w-1.5 h-1.5 bg-primary rounded-full animate-pulse' />
                <View
                  className='w-1.5 h-1.5 bg-primary rounded-full animate-pulse'
                  style={{ animationDelay: '150ms' }}
                />
                <View
                  className='w-1.5 h-1.5 bg-primary rounded-full animate-pulse'
                  style={{ animationDelay: '300ms' }}
                />
              </View>
              <Text className='text-sm text-primary italic font-medium'>
                typing
              </Text>
            </View>
          ) : (
            <Text
              className={`text-sm flex-1 ${
                hasUnread
                  ? 'text-foreground font-medium'
                  : 'text-subtle-foreground'
              }`}
              numberOfLines={1}
            >
              {chat.lastMessage?.text || 'No messages yet'}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
};

export default ChatItem;
