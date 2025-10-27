import { Heart, Music, Search, User } from "lucide-react-native";
import { JSX } from "react";
const iconsMap: Record<string, ({ color }: { color: string }) => JSX.Element> =
  {
    Music: ({ color }) => <Music color={color} size={30} />,
    Search: ({ color }) => <Search color={color} size={30} />,
    Favorite: ({ color }) => <Heart color={color} size={30} />,
    Profile: ({ color }) => <User color={color} size={30} />,
  };
export default iconsMap;
