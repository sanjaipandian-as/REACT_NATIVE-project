import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import tw from "twrnc";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import SearchBar from "@/componants/SearchBar";
import { useRouter } from "expo-router";
import useFetch from "@/services/usefetch";
import { fetchMovies } from "@/services/api";
import { FlatList } from "react-native";
import MovieCard from "@/componants/MovieCard";




export default function Index() {
  const router = useRouter();

  const { data: movies, loading: moviesLoding, error: moviesError } = useFetch(() =>
    fetchMovies({
      query: ''

    }))

  return (
    <View style={tw`flex-1 bg-[#030d14]`}>

      <Image
        source={images.bg}
        style={tw`absolute w-full h-full z-0`}
        resizeMode="cover"
      />

      <ScrollView
        style={tw`flex-1 px-5`}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >

        <Image source={icons.logo} style={tw`w-12 h-10 mt-20 mb-5 mx-auto`} />

        {moviesLoding ? (
          <ActivityIndicator
            size="large"
            color="white"
            style={tw`mt-10 self-center`}
          />
        ) : moviesError ? (
          <Text>Error: {moviesError?.message}</Text>
        ) : (
          <View style={tw`flex-1 mt-5`}>
            <SearchBar
              onPress={() => router.push("/tabs/search")}
              placeholder="Search for a movie"
            />

            <>
              <Text style={tw`text-lg text-white font-bold mt-5 mb-5`}>Latest Movie</Text>
              <FlatList
                data={movies}
                renderItem={({ item }) => (

                  <MovieCard
                    {...item}
                  />
                )}
                keyExtractor={(item) => item.id.toString()}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: "flex-start",
                  gap: 15,
                  paddingRight: 5,
                  marginBottom: 10,
                }}
                  style={tw`mt-2 pb-32`}
                scrollEnabled={false}
              />
            </>

          </View>
        )}


      </ScrollView>
    </View>
  );
}
