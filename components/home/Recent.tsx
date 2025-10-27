import images from "@/constants/ImageMap";
import React from "react";
import { Image, ScrollView, Text, View } from "react-native";



const musics = [
  { title: "Something of us", image: "us" },
  { title: "Calmness playlist", image: "guitar" },
  {title:"Lets rock it",image:'rock'}
];

const Recent = () => {
  return (
    <View className="pt-10">
      <Text className="text-gray-50 text-2xl pt-7 px-5">
        Recently Played
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        className="pt-4"
      >
        {musics.map((music, i) => (
          <View key={i} className="flex flex-col pr-3 items-start gap-2">
            <Image
              source={images[music.image]}
              style={{width:150,height:150,borderRadius:10}}
            />
            <Text className="pl-1 text-gray-50 text-base text-center">
              {music.title}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Recent;
