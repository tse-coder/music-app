import images from "@/constants/ImageMap";
import { NavigatorProps } from "@/types/props";
import { useNavigation } from "@react-navigation/native";
import { Heart, Play } from "lucide-react-native";
import React from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

export interface Music {
  title: string;
  author: string;
  type: string;
  image: string;
  id: number;
}

export const musics: Music[] = [
  { title: "I don't miss you", author: "Last of us", type: "Album", image: 'street',id:1 },
];

const NewRlease = () => {
  
  const navigator = useNavigation<NavigatorProps>();

  return (
    <View className="flex flex-col gap-2 py-4 px-5">
      <Text className="text-gray-50 text-2xl py-5">New Realise</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {musics.map(({ title, author, image, type,id }: Music, i) => (
          <View
            key={i}
            className="bg-[#101010] flex flex-row justify-between rounded-xl overflow-hidden w-100"
          >
            <Image
              style={{ width: 140, height: 170 }}
              source={images[image]}
            />
            <View className="flex-1 p-5">
              <View>
                <Text className="text-lg text-gray-50 font-semibold">
                  {title}
                </Text>
                <Text className="text-md text-gray-50 font-muted">
                  {author}
                </Text>
                <Text className="text-md text-gray-50 font-muted">
                  {type}
                </Text>
              </View>
              <View className="flex-1 flex flex-row justify-between items-end">
                <Pressable>
                  <Heart width={24} height={24} color={"#fafafa"} />
                </Pressable>
                <Pressable
                  onPress={() => {
                    navigator.navigate("music", { id })
                  }}
                >
                  <Play width={24} height={24} color={"#fafafa"} />
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default NewRlease;
