import Avatar from "@/components/profile/Avatar";
import FilteredDisplay from "@/components/profile/FilteredDisplay";
import Filterer from "@/components/profile/Filterer";
import { Filter, musicFilters } from "@/constants/musicList";
import { FilterContext } from "@/context/FilterContext";
import React, { useState } from "react";
import { View } from "react-native";

const Profile = () => {
  const [filters, setFilters] = useState<Filter[]>(musicFilters);

  return (
    <FilterContext.Provider value={{ filters, setFilters }}>
      <View className="flex-1 bg-gray-950">
        <Avatar />
        <Filterer />
        <FilteredDisplay />
      </View>
    </FilterContext.Provider>
  );
};

export default Profile;
