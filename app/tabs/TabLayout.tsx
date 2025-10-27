
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import CustomTab from "@/components/CustomTab";
import Music from "./Music";
import Search from "./Search";
import Profile from "./Profile";
import Favorite from "./Favorite";

export default function TabLayout() {
  const Tab = createBottomTabNavigator();
  return (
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
    </Tab.Navigator>
  );
}
