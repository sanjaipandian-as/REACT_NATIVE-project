import { View, Image, TextInput } from 'react-native'
import React from 'react'
import tw from "twrnc"
import { icons } from '@/constants/icons'

interface Props{
  placeholder:string;
  onPress?:()=>void;
  value:string;
  onChangeText:(text: string)=>void
}

const SearchBar = ({placeholder, onPress, value, onChangeText}: Props) => {
  return (
    <View style={[
    tw`flex-row items-center rounded-full px-5 py-4`,{ backgroundColor: "#0f0d23" },]}>
      <Image 
        source={icons.search} 
        style={tw`w-5 h-5`} 
        resizeMode="contain" 
        tintColor="#ab8bff"
      />
        <TextInput 
            onPress={onPress}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            placeholderTextColor="#a8b5db" 
            style={tw`flex-1 ml-2 text-white`}
        />
    </View>
  )
}

export default SearchBar
