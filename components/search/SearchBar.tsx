import { musicList1 } from "@/constants/musicList";
import { useMusicsContext } from "@/context/MusicsContext";
import { useSearchContext } from "@/context/SearchContext";
import { Filter, Search } from "lucide-react-native";
import React, { useEffect } from "react";
import { Pressable, TextInput, View } from "react-native";
const SearchBar = () => {
  const { searchValue, setSearchValue } = useSearchContext();
  const { setMusicsList } = useMusicsContext();
  useEffect(() => {
    setMusicsList(
      musicList1.filter((music) =>
        music.title.toLowerCase().includes(searchValue.toLowerCase())
      )
    );
  },[searchValue]);
  return (
    <View className="w-full pt-20 flex-row flex items-center justify-between gap-4 px-5 my-2">
      <View className="flex flex-row items-center gap-2 border border-gray-600 rounded-4xl px-4 flex-1">
        <Search color={"white"} width={20} height={20} />
        <TextInput
          placeholder="search ..."
          className="placeholder:text-gray-100 text-gray-200"
          onChangeText={(text) => setSearchValue(text)}
          value={searchValue}
        />
      </View>
      <Pressable>
        <Filter color={"white"} width={20} height={20} />
      </Pressable>
    </View>
  );
};

export default SearchBar;
