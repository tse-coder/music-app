import iconsMap from "@/constants/IconMap";
import React from "react";
import { Pressable, Text } from "react-native";

interface TabBarProps {
  isFocused: boolean;
  label: string;
  routeName: string;
  onPress: () => void;
  onLongPress: () => void;
}

const TabBarButton = (props: TabBarProps) => {
  const { onPress, onLongPress, label, routeName, isFocused } = props;
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      className="flex items-center justify-center gap-[2px]"
    >
      {iconsMap[props.routeName]({ color: isFocused ? "#34D1BF" : "#FAFAFA" })}
      <Text className={isFocused ? "text-teal-400" : "text-gray-50"}>
        {label}
      </Text>
    </Pressable>
  );
};

export default TabBarButton;
