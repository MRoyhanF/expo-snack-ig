import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Image, Pressable, Text, View, type ImageSourcePropType } from 'react-native';

type StoryProps = {
  id: number | string;
  image: ImageSourcePropType;
  username: string;
  isYou?: boolean;
  size?: number;
  onPress?: () => void;
};

export default function Story({ id, image, username, isYou = false, size = 60, onPress }: StoryProps) {
  const colorScheme = useColorScheme();
  const tint = Colors[colorScheme ?? 'light'].tint;

  return (
    <View key={String(id)} style={{ alignItems: 'center', marginHorizontal: 8 }}>
      <Pressable
        onPress={onPress ?? (() => console.log('Open story', username))}
        accessibilityLabel={`Open ${username} story`}
        style={{ position: 'relative' }}>
        <Image
          source={image}
          style={{
            width: size,
            height: size,
            borderRadius: size / 2,
            borderWidth: 3,
            borderColor: isYou ? '#bbb' : '#ff8501',
          }}
        />

        {isYou ? (
          <View style={{ position: 'absolute', right: -2, bottom: -2, backgroundColor: '#fff', borderRadius: 12 }}>
            <FontAwesome name="plus-circle" size={18} color={tint} />
          </View>
        ) : null}
      </Pressable>
      <Text style={{ fontSize: 12, marginTop: 6, maxWidth: size + 8, textAlign: 'center' }} numberOfLines={1} ellipsizeMode="tail">
        {username}
      </Text>
    </View>
  );
}
