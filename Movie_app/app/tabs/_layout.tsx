import { StyleSheet, Image, ImageBackground, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { images } from "@/constants/images"
import tw from "twrnc"
import { icons } from '@/constants/icons'
import { Text } from '@react-navigation/elements'

const TabIcon = ({ focused, icon, title }: any) => {
  return (
    <View style={tw`flex flex-row min-w-[110px] h-18 top-3 bottom-0 justify-center items-center rounded-full`}>
      {focused ? (
        <ImageBackground
          source={images.highlight}
          style={tw`flex flex-row w-full h-full justify-center items-center rounded-full overflow-hidden`}
          resizeMode="stretch"
        >
          <Image
            source={icon}
            style={tw`w-5 h-5`}
            tintColor="#151312"
            resizeMode="contain"
          />
          <Text style={tw`text-base font-semibold ml-2`}>
            {title}
          </Text>
        </ImageBackground>
      ) : (
        <View style={tw`flex flex-row w-full h-full justify-center items-center rounded-full`}>
          <Image
            source={icon}
            style={tw`w-5 h-5`}
            tintColor="#A8B5DB"
            resizeMode="contain"
          />
        </View>
      )}
    </View>
  )
}

const _layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: '100%',
          height: '100%',
          justifyContent: 'center',
          alignItems: 'center'
        },
        tabBarStyle: {
          backgroundColor: '#0f0d23',
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 64,
          position: 'absolute',
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: '#0f0d23'
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          )
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.search} title="Search" />
          )
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.person} title="Profile" />
          )
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.save} title="Saved" />
          )
        }}
      />
    </Tabs>
  )
}

export default _layout

const styles = StyleSheet.create({})
