import images from "@/constants/ImageMap";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

const artists = [{ image: "calm" }, { image: "concert" }];

const FavoriteArtists = () => {
  return (
    <View className="px-5">
      <Text className="text-gray-50 text-2xl mt-5">Your Favorite artists</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="py-5"
      >
        {artists.map((artist, i) => (
          <View className="mr-4" key={i}>
            <Image
              source={images[artist.image]}
              style={{ width: 140, height: 140 ,borderRadius:70}}
            />
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default FavoriteArtists;
