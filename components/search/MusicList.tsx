import { useMusicsContext } from "@/context/MusicsContext";
import React from "react";
import { ScrollView } from "react-native";
import MusicCard from "../MusicCard";

const MusicList = () => {
  const { musicsList } = useMusicsContext();
  return (
    <ScrollView className="mx-3">
      {musicsList.map((music, i) => (
        <MusicCard key={i} music={music} />
      ))}
    </ScrollView>
  );
};

export default MusicList;
