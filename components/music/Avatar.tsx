import images from "@/constants/ImageMap";
import { ArrowLeft, Play, Shuffle } from "lucide-react-native";
import React from "react";
import {
  Image,
  Pressable,
  Text,
  Touchable,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

const Avatar = () => {
  const { width } = useWindowDimensions();

  return (
    <View>
      <View style={{ overflow: "hidden", height: 400, position: "relative" }}>
        <Image source={images["wonder"]} height={300} />
        <Pressable className="absolute top-24 left-7 bg-gray-400/20 p-2 rounded-full">
          <ArrowLeft color={"white"} />
        </Pressable>
        <View className="w-100 absolute bottom-10 p-8">
          <Text className="text-gray-50 text-3xl text-wrap">
            4 COOL DUDE ON THE STREET
          </Text>
        </View>
      </View>
      <View className="w-full px-5">
        <Text className="text-gray-500 mt-5">325,624,900 Monthly Listeners this</Text>
        <View className="w-full flex flex-row justify-between items-center pr-3 py-10">
          <TouchableOpacity className="rounded-md border-1 border-gray-50 w-24 h-10 flex justify-center items-center">
            <Text className="text-gray-50">Follow</Text>
          </TouchableOpacity>
          <View className="flex flex-row gap-5 items-center">
            <TouchableOpacity>
              <Shuffle color={"#FAFAFA"} width={20} height={20}/>
            </TouchableOpacity>
            <TouchableOpacity className="bg-teal-500 p-2 rounded-full">
              <Play color={"#FAFAFA"} width={24} height={24}/>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Avatar;
