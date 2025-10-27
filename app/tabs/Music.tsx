import FavoriteArtists from "@/components/home/FavoriteArtists";
import NewRlease from "@/components/home/NewRelease";
import Recent from "@/components/home/Recent";
import TopBar from "@/components/home/TopBar";
import React from "react";
import { ScrollView } from "react-native-gesture-handler";

const Music = () => {
  return (
    <ScrollView className="bg-gray-950 flex-1">
      <TopBar />
      <Recent />
      <NewRlease />
      <FavoriteArtists />
    </ScrollView>
  );
};

export default Music;
