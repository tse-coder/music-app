import { musics } from "@/components/home/Recent";
import images from "@/constants/ImageMap";
import { NavigatorProps, RootStackParamList } from "@/types/props";
import Slider from "@react-native-community/slider";
import { RouteProp, useNavigation } from "@react-navigation/native";
import {
  ChevronLeft,
  MoreVertical,
  Pause,
  Play,
  Repeat,
  Shuffle,
  StepBack,
  StepForward,
} from "lucide-react-native";
import React, { useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

type PlayerScreenRouteProp = RouteProp<RootStackParamList, "player">;

const Player = ({ route }: { route: PlayerScreenRouteProp }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const currentDuration = "01:45";
  const totalDuration = "04:32";
  const navigator = useNavigation<NavigatorProps>();

  const { id } = route.params;

  const currentMusic = musics.find((m) => m.id === id);

  if (!currentMusic) {
    return (
      <View className="flex-1 bg-gray-950 items-center justify-center">
        <Text className="text-red-500">
          Error: Music not found for ID: {id}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-950 px-5 pt-12 sm:pt-16">
      <View className="w-full flex flex-row items-center justify-between px-2 pb-5">
        <TouchableOpacity className="p-2" onPress={() => navigator.goBack()}>
          <ChevronLeft color={"#FAFAFA"} size={28} />
        </TouchableOpacity>
        <TouchableOpacity className="p-2">
          <MoreVertical color={"#FAFAFA"} size={28} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        className="flex-grow"
      >
        <View className="flex flex-col items-center justify-center flex-1 w-full pt-4">
          <Image
            source={images[currentMusic.image as keyof typeof images]}
            style={{ width: 320, height: 320, borderRadius: 16 }}
            resizeMode="cover"
            className="shadow-xl shadow-gray-800/50"
          />

          <View className="w-full mt-8 items-center px-4">
            <Text
              className="text-gray-50 text-3xl sm:text-4xl font-bold text-center"
              numberOfLines={2}
            >
              {currentMusic.title}
            </Text>
            <Text
              className="text-gray-400 text-lg sm:text-xl font-medium mt-1 text-center"
              numberOfLines={1}
            >
              Artist Name Here
            </Text>
          </View>
        </View>
      </ScrollView>
      <View className="flex flex-row mt-10 w-full items-center px-2 border-t border-gray-800/50">
        <Text className="text-gray-400 text-sm w-12">{currentDuration}</Text>
        <Slider
          minimumValue={0}
          maximumValue={1}
          value={0.4}
          style={{ flex: 1, height: 40 }}
          thumbTintColor="#34D1BF"
          minimumTrackTintColor="#34D1BF"
          maximumTrackTintColor="#555555"
        />
        <Text className="text-gray-400 text-sm w-12 text-right">
          {totalDuration}
        </Text>
      </View>

      <View className="w-full flex flex-row items-center justify-between px-2 py-8 sm:py-12 ">
        <TouchableOpacity className="p-2">
          <Shuffle color={"#FAFAFA77"} size={24} />
        </TouchableOpacity>
        <TouchableOpacity className="p-2">
          <StepBack color={"#a0a0a0"} size={36} />
        </TouchableOpacity>

        <TouchableOpacity
          className="p-4 rounded-full bg-gray-50"
          onPress={() => setIsPlaying((prev) => !prev)}
        >
          {isPlaying ? (
            <Pause color={"#101010"} size={36} />
          ) : (
            <Play color={"#101010"} size={36} />
          )}
        </TouchableOpacity>

        <TouchableOpacity className="p-2">
          <StepForward color={"#a0a0a0"} size={36} />
        </TouchableOpacity>
        <TouchableOpacity className="p-2">
          <Repeat color={"#FAFAFA77"} size={24} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Player;
