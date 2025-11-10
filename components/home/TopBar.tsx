import { Ionicons } from "@expo/vector-icons";
import { Bell, BellDot } from "lucide-react-native";
import React from "react";
import { Text, View } from "react-native";

const TopBar = () => {
  return (
    <View className="flex flex-row justify-between px-10 pt-20">
      <Text className="text-gray-50 text-lg">
        Musi<Text className="text-teal-400">fy</Text>
      </Text>
      {/* <BellDot className="text-gray-50 size-6" color={'#fafafa'} /> */}
      <Ionicons name="notifications-outline" size={24} color="#fafafa" />
    </View>
  );
};

export default TopBar;
