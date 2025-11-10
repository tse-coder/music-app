import { Filter, musicList1 } from "@/constants/musicList";
import { useFilterContext } from "@/context/FilterContext";
import { useMusicsContext } from "@/context/MusicsContext";
import React from "react";
import { Pressable, ScrollView, Text } from "react-native";

const Filterer = () => {
  const { filters, setFilters } = useFilterContext();
  const { setFilteredMusics } = useMusicsContext();
  return (
    <ScrollView horizontal className="py-2">
      {filters.map((filter: Filter, i) => (
        <Pressable
          onPress={() => {
            setFilters((prefFilter) =>
              prefFilter.map((fltr) =>
                fltr.tag == filter.tag
                  ? { tag: fltr.tag, active: !fltr.active }
                  : fltr.active
                  ? { tag: fltr.tag, active: !fltr.active }
                  : fltr
              )
            );
            setFilteredMusics(
              musicList1.filter((music) =>{
                if (filter.tag == "all"){
                  return music;
                }else if(filter.tag == 'favorite' && music.favorite){
                  return music;
                }else if(filter.tag == 'recent' && music.recent){
                  return music
                }
              }
              )
            );
          }}
          key={i}
          className={`${
            filter.active ? "bg-gray-50 border-0" : "bg-[#1b1b1b]"
          } h-8 w-40 flex justify-center items-center rounded-full mx-2`}
        >
          <Text
            className={`font-semibold ${
              filter.active ? "text-gray-800" : "text-gray-50"
            }`}
          >
            {filter.tag.toLocaleUpperCase()}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default Filterer;
