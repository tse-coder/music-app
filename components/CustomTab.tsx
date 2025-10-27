// @ts-nocheck
import { useWindowDimensions, View } from 'react-native';
import { useLinkBuilder, useTheme } from '@react-navigation/native';
import { Text, PlatformPressable } from '@react-navigation/elements';
import { BottomTabBarProps, } from '@react-navigation/bottom-tabs';
import TabBarButton from './TabBarButton';
export default function CustomTab({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors } = useTheme();
  const { buildHref } = useLinkBuilder();
  const { width } = useWindowDimensions();

  return (
    <View className='flex flex-row justify-between items-center bg-black text px-10 py-5'>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        return (
            <TabBarButton
                key={route.key}
                onPress={onPress}
                onLongPress={onLongPress}
                label={label}
                isFocused={isFocused}
                routeName={route.name}
            />
        );
      })}
    </View>
  );
}