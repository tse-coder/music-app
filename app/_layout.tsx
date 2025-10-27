import { createStackNavigator } from "@react-navigation/stack";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import Music from "./Music";
import TabLayout from "./tabs/TabLayout";
const Stack = createStackNavigator();

export default function RootLayout() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["bottom"]}>
      <StatusBar barStyle="light-content" />
      <Stack.Navigator
        screenOptions={{ headerShown: false }}
        initialRouteName="music"
      >
        <Stack.Screen name="home" component={TabLayout} />
        <Stack.Screen name="music" component={Music} />
      </Stack.Navigator>
    </SafeAreaView>
  );
}
