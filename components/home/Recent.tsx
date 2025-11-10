import images from "@/constants/ImageMap";
import { NavigatorProps } from "@/types/props";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

export const musics = [
  { title: "Something of us", image: "us", id: 1 },
  { title: "Calmness playlist", image: "guitar", id: 2 },
  { title: "Lets rock it", image: "rock", id: 3 },
];

const Recent = () => {
  const navigator = useNavigation<NavigatorProps>();
  return (
    <View className="pt-10">
      <Text className="text-gray-50 text-2xl pt-7 px-5">Recently Played</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        className="pt-4"
      >
        {musics.map((music, i) => (
          <Pressable
            key={i}
            className="flex flex-col pr-3 items-start gap-2"
            onPress={() => navigator.navigate("player", { id: music.id! })}
          >
            <Image
              source={images[music.image]}
              style={{ width: 150, height: 150, borderRadius: 10 }}
            />
            <Text className="pl-1 text-gray-50 text-base text-center">
              {music.title}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
};

export default Recent;
