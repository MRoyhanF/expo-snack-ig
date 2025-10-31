import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { Image, Text, View, type ImageSourcePropType } from 'react-native';

type FeedProps = {
  profile: string | number | ImageSourcePropType;
  username: string;
  post?: string | number | ImageSourcePropType;
};

export const Feed: React.FC<FeedProps> = (props) => {
    const { profile, username, post } = props;

    const profileSource =
      typeof profile === 'string' && (profile.startsWith('http') || profile.startsWith('data:'))
        ? { uri: profile }
        : (profile as ImageSourcePropType);

    const postSource =
      typeof post === 'string' && (post?.startsWith('http') || post?.startsWith('data:'))
        ? { uri: post }
        : (post as ImageSourcePropType | undefined);

    return (
        <View>
            {/* part 1 */}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                margin: 8
            }}>
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                }}>
                    <Image
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: 100
                        }}
                        source={profileSource}
                    />
                    <Text style={{
                        marginLeft: 8,
                        fontWeight: 'bold'
                    }}>{username}</Text>
                </View>
                <FontAwesome
                    name='ellipsis-h'
                    size={24}
                    style={{ marginRight: 8 }}
                />
            </View>

            {/* part 2 */}
            {post ? (
              <Image
                source={postSource}
                style={{ width: '100%', height: 300, backgroundColor: '#eee' }}
                resizeMode="cover"
              />
            ) : null}

            {/* part 3 */}
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between'
            }}>
                <View style={{ flexDirection: 'row' }}>
                    <View style={{ margin: 8 }}>
                        <FontAwesome name='heart-o' size={24} />
                    </View>
                    <View style={{ margin: 8 }}>
                        <FontAwesome name='comment-o' size={24} />
                    </View>
                    <View style={{ margin: 8 }}>
                        <FontAwesome name='paper-plane-o' size={24} />
                    </View>
                </View>
                <View style={{ margin: 8 }}>
                    <FontAwesome name='bookmark-o' size={24} />
                </View>
            </View>
        </View>
    )
};