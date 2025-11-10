import { NavigationProp } from "@react-navigation/native";

export type RootStackParamList = {
  home: undefined;
  music: { id: number };
  player: { id: number };
};
export type NavigatorProps = NavigationProp<RootStackParamList>;
