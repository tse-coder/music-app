import MusicList from "@/components/search/MusicList";
import SearchBar from "@/components/search/SearchBar";
import { SearchContext } from "@/context/SearchContext";
import React, { useState } from "react";
import { View } from "react-native";

const Search = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  return (
    <SearchContext.Provider value={{ searchValue, setSearchValue }}>
      <View className="flex-1 bg-gray-950">
        <SearchBar />
        <MusicList />
      </View>
    </SearchContext.Provider>
  );
};

export default Search;
