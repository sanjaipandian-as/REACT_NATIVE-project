import { StyleSheet, Text, TouchableOpacity, View, } from 'react-native'
import React from 'react'
import tw from "twrnc"
import { Link } from 'expo-router'
import { Image } from 'react-native'
import { icons } from '@/constants/icons'

const MovieCard = ({id,poster_path,title,vote_average,release_date}: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
        <TouchableOpacity style={tw`w-[30%]`}>
            <Image
                source={{
                    uri: poster_path 
                        ? `https://image.tmdb.org/t/p/w500${poster_path}`:'https://placehold.co/600x400/iaiaia/ffffff.png'
                }}
                style={tw`-full h-52 rounded-lg resizemode="cover`}
            />
            <Text style={tw`text-sm font-bol text-white mt-2 `} numberOfLines={1}>{title}</Text>
            <View style={tw`flex-row items-center justify-start gap-x-1`}>
                <Image source={icons.star} style={tw`size-4`}/>
                <Text style={tw`text-x5 text-white font-bold uppercase`}>{Math.round(vote_average/2)}</Text>
            </View>
            <View style={tw`flex-row items-center  jusrigy-between`}>
                <Text style={tw`text-xs text-white font-medium mt-1`}>{release_date?.split('-')[0]}</Text>
                {/* <Text style={tw`text-xs font-medium text-white uppercase`}>Movie</Text> */}
            </View>
        </TouchableOpacity>
    </Link>
  )
}

export default MovieCard

const styles = StyleSheet.create({})