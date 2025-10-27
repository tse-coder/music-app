import { Search } from "lucide-react-native";
import React, { SetStateAction } from "react";
import { Text, TextInput, View } from "react-native";
interface SearchBarProps{
  searchValue:string,
  setSearchValue: React.Dispatch<React.SetStateAction<string>>
}
const SearchBar = ({searchValue,setSearchValue}:SearchBarProps) => {
  return (
    <View className="w-full pt-20">
      <View className="flex flex-row mx-20 items-center gap-2 border-2 border-gray-100 rounded-xl px-2 ">
        <Search color={"white"} width={20} height={20} />
        <TextInput
          placeholder="search ..."
          className="placeholder:text-gray-100 text-gray-200"
          onChangeText={(text)=>setSearchValue(text)}
          value={searchValue}
        />
      </View>
      <Text className="text-white">{searchValue}</Text>
    </View>
  );
};

export default SearchBar;
