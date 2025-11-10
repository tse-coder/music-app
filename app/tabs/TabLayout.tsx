
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React, { useState } from "react";
import CustomTab from "@/components/CustomTab";
import Music from "./Music";
import Search from "./Search";
import Profile from "./Profile";
import Favorite from "./Favorite";
import { MusicsContext } from "@/context/MusicsContext";
import { MusicProps, musicList1 } from "@/constants/musicList";

export default function TabLayout() {
  const [musicsList, setMusicsList] = useState<MusicProps[]>(musicList1);
  const Tab = createBottomTabNavigator();
    const [filteredMusics, setFilteredMusics] = useState<MusicProps[]>(musicList1);
  return (
    <MusicsContext.Provider value={{filteredMusics,setFilteredMusics, musicsList, setMusicsList }}>
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomTab {...props} />}
    >
      <Tab.Screen name="Music" component={Music} />
      <Tab.Screen name="Search" component={Search} />
      <Tab.Screen name="Favorite" component={Favorite} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator></MusicsContext.Provider>
  );
}
