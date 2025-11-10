import images from "@/constants/ImageMap";
import { useMusicsContext } from "@/context/MusicsContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";

const FilteredDisplay = () => {
  const { filteredMusics } = useMusicsContext();
  return (
    <View className="flex-1 py-5">
      <ScrollView >
        {filteredMusics.map((music, i) => (
          <View
            className="w-full bg-black flex flex-row items-center justify-between px-5 py-2 gap-4 rounded-xl"
            key={i}
          >
            <Text className="text-gray-100">{music.id}</Text>
            <Image
              source={images[music.image]}
              width={70}
              height={70}
              className="w-10 h-10 rounded-lg"
            />
            <View className="flex-1">
              <Text className="text-white">{music.title}</Text>
              <Text className="text-gray-300 text-sm">{music.author}</Text>
              <Text className="text-sm text-gray-400">{music.type}</Text>
            </View>
            <View className="flex flex-row gap-4">
              {/* <Menu className="text-white size-10" /> */}
              {music.favorite ? (
                <Ionicons name="heart" color={"red"} size={24} />
              ) : (
                <Ionicons name="heart-outline" color={"#fafafa"} size={24} />
              )}
              <Ionicons name="ellipsis-vertical" color={"#fafafa"} size={24} />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default FilteredDisplay;
