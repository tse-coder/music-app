import images from "@/constants/ImageMap";
import { NavigatorProps } from "@/types/props";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { musics, type Music } from "../home/NewRelease";

const Avatar = ({ id }: { id: number }) => {
  const navigator = useNavigation<NavigatorProps>();
  const music: Music = musics.find((music) => music.id == id)!;
  return (
    <View>
      <View style={{ overflow: "hidden", height: 400, position: "relative" }}>
        <Image source={images[music.image]} height={300} />
        <Pressable
          className="absolute top-24 left-7 bg-black p-2 rounded-full"
          onPress={() => navigator.goBack()}
        >
          {/* <ArrowLeft color={"white"} /> */}
          <Ionicons name="arrow-back" size={24} color="#fafafa" />
        </Pressable>
        <View className="w-100 absolute bottom-10 p-8">
          <Text className="text-gray-50 text-3xl text-wrap">{music.title}</Text>
        </View>
      </View>
      <View className="w-full px-5">
        <Text className="text-gray-500 mt-5">
          325,624,900 Monthly Listeners this
        </Text>
        <View className="w-full flex flex-row justify-between items-center pr-3 py-10">
          <TouchableOpacity className="rounded-md border-1 border-gray-50 w-24 h-10 flex justify-center items-center">
            <Text className="text-gray-50">Follow</Text>
          </TouchableOpacity>
          <View className="flex flex-row gap-5 items-center">
            <TouchableOpacity>
              {/* <Shuffle color={"#FAFAFA"} width={20} height={20}/> */}
              <Ionicons name="shuffle-sharp" size={20} color="#fafafa" />
            </TouchableOpacity>
            <TouchableOpacity className="bg-teal-500 p-2 rounded-full">
              {/* <Play color={"#FAFAFA"} width={24} height={24}/> */}
              <Ionicons name="play-outline" size={24} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Avatar;
