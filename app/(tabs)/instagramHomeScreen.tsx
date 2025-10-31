// (Colors removed — Story component handles its own theming)
import Story from '@/components/instagram/story';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { Feed } from '../../components/instagram/Feed';

const InstagramHomeScreen = () => {
    const stories = [
        { id: 'you', image: require('@/assets/images/ig/profilePicture1.png'), username: 'Your Story', isYou: true },
        { id: 1, image: require('@/assets/images/ig/profilePicture2.png'), username: 'anna' },
        { id: 2, image: require('@/assets/images/ig/profilePicture3.png'), username: 'mike' },
        { id: 3, image: require('@/assets/images/ig/profilePicture4.png'), username: 'sara' },
        { id: 4, image: require('@/assets/images/ig/profilePicture5.png'), username: 'tom' },
        { id: 5, image: require('@/assets/images/ig/profilePicture2.png'), username: 'anna' },
        { id: 6, image: require('@/assets/images/ig/profilePicture3.png'), username: 'mike' },
        { id: 7, image: require('@/assets/images/ig/profilePicture4.png'), username: 'sara' },
        { id: 8, image: require('@/assets/images/ig/profilePicture5.png'), username: 'tom' },
    ];

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingVertical: 8,
            }}>
                <Text
                    style={{
                      fontFamily: 'StyleScript-Regular', 
                      fontSize: 40, marginLeft: 16
                    }}>
                    Instagram
                </Text>
                <View style={{
                    flexDirection: 'row', 
                    alignItems:'center', marginRight: 8
                }}>

                    <View style={{ margin: 8 }}>
                        <FontAwesome name='plus-square-o'
                            size={26}
                        />
                    </View>
                    <View style={{ margin: 8 }}>
                        <FontAwesome name='heart-o'
                            size={26}
                        />
                    </View>
                    <View style={{ margin: 8 }}>
                        {/* <FontAwesome name='paper-plane-outline' */}
                        <FontAwesome name='paper-plane-o'
                            size={26}
                        />
                    </View>

                </View>
            </View>

            {/* Stories section */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingVertical: 8, paddingHorizontal: 8 }}>
                {stories.map((s) => (
                    <Story
                        key={String(s.id)}
                        id={s.id}
                        image={s.image}
                        username={s.username}
                        isYou={Boolean(s.isYou)}
                        onPress={() => console.log('Open story', s.username)}
                    />
                ))}
            </ScrollView>


            {/* Feeds section */}
            <ScrollView contentContainerStyle={{ paddingBottom: 48 }}>
                <Feed
                    profile={require('@/assets/images/ig/profilePicture1.png')}
                    username='john_doe'
                    post={require('@/assets/images/feed/201215.jpg')}
                />
                <Feed
                    profile={require('@/assets/images/ig/profilePicture2.png')}
                    username='jane_doe'
                    post={require('@/assets/images/feed/292026.jpg')}
                />
                <Feed
                    profile={require('@/assets/images/ig/profilePicture3.png')}
                    username='alex_s'
                    post={require('@/assets/images/feed/496881.jpg')}
                />
                <Feed
                    profile={require('@/assets/images/ig/profilePicture4.png')}
                    username='maria'
                    post={require('@/assets/images/feed/316297.jpg')}
                />
            </ScrollView>
        </SafeAreaView>
    )
};

export default InstagramHomeScreen;