import images from "@/constants/ImageMap";
import { Ionicons } from "@expo/vector-icons";
import { AtSign } from "lucide-react-native";
import React from "react";
import {
  Image,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

const Avatar = () => {
  const { width } = useWindowDimensions();
  return (
    <View>
      <View className="relative">
        <Image
          source={images["cover"]}
          width={width}
          height={300}
          className="w-full h-full"
        />
        <View className="w-30 h-30 w-30 bg-black absolute bottom-[-45] left-5 rounded-full z-10">
          <Image
            source={images["profile"]}
            width={90}
            height={90}
            className="m-2 rounded-full"
          />
        </View>
      </View>
      <View className="bg-[#1b1b1b] my-2 flex w-full flex-row items-center py-2">
        <View className="w-40"></View>
        <View className="flex flex-col gap-1 py-4 flex-1 pb-10">
          <Text className="text-gray-50 text-xl">Mary Angel</Text>
          <View className="flex flex-row gap-1 items-center">
            <AtSign
              className="size-3 text-gray-200"
              color={"#e0e0e0"}
              size={16}
            />
            <Text className="text-gray-200">mercy@example.com</Text>
          </View>
        </View>
        <Pressable>
          <Ionicons
            name="ellipsis-vertical"
            size={25}
            color={"#fafafa"}
            style={{ marginHorizontal: 20 }}
          />
        </Pressable>
      </View>
    </View>
  );
};

export default Avatar;
