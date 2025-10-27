import ArtistRecomendetion from "@/components/music/ArtistRecomendetion";
import Avatar from "@/components/music/Avatar";
import MusicList from "@/components/music/MusicList";
import SearchBar from "@/components/SearchBar";
import React, { useState } from "react";
import { ScrollView, Text, View } from "react-native";

export default function Music() {
  const [searchValue, setsearchValue] = useState<string>("")
  return (
    <ScrollView className="flex-1 bg-gray-950 text-gray-50">
      <Avatar />
      <ArtistRecomendetion />
      <MusicList />
    </ScrollView>
  );
}
