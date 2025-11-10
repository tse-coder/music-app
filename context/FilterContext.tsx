import { Filter } from "@/constants/musicList";
import React, { createContext, SetStateAction, useContext } from "react";

type FilterContextProps ={
    filters: Filter[],
    setFilters: React.Dispatch<SetStateAction<Filter[]>>
}
export const FilterContext = createContext<FilterContextProps|undefined>(undefined);

export const useFilterContext = ()=>{
    const filter = useContext(FilterContext);
    if(filter === undefined) throw new Error("useFilterContext must be used within FilterProvider");
    return filter;
}