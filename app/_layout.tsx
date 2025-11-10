import { RootStackParamList } from "@/types/props";
import { createStackNavigator } from "@react-navigation/stack";
import React from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import Music from "./Music";
import Player from "./Player";
import TabLayout from "./tabs/TabLayout";

const Stack = createStackNavigator<RootStackParamList>();

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="home"
      >
        <Stack.Screen name="home" component={TabLayout} />
        <Stack.Screen name="music" component={Music} />
        <Stack.Screen name="player" component={Player} />
      </Stack.Navigator>
    </SafeAreaView>
  );
}
