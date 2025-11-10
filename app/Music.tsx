import ArtistRecomendetion from "@/components/music/ArtistRecomendetion";
import Avatar from "@/components/music/Avatar";
import MusicList from "@/components/music/MusicList";
import { RootStackParamList } from "@/types/props";
import type { RouteProp } from "@react-navigation/native";
import React from "react";
import { ScrollView } from "react-native";

export default function Music({
  route,
}: {
  route: RouteProp<RootStackParamList, "music">;
}) {
  const {id} = route.params;
  return (
    <ScrollView className="flex-1 bg-gray-950 text-gray-50">
      <Avatar id={id} />
      <ArtistRecomendetion />
      <MusicList />
    </ScrollView>
  );
}
