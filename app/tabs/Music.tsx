import FavoriteArtists from "@/components/home/FavoriteArtists";
import NewRlease from "@/components/home/NewRelease";
import Recent from "@/components/home/Recent";
import TopBar from "@/components/home/TopBar";
import React from "react";
import { View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

const Music = () => {
  return (
    <View className="bg-gray-950 flex-1">
      <TopBar />
      <ScrollView>
        <Recent />
        <NewRlease />
        <FavoriteArtists />
      </ScrollView>
    </View>
  );
};

export default Music;
