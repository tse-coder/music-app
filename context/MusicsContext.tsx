import {  MusicProps } from "@/constants/musicList";
import React, { createContext, SetStateAction, useContext } from "react";

type MusicsContextType = {
    musicsList:MusicProps[];
    setMusicsList:React.Dispatch<SetStateAction<MusicProps[]>>;
    filteredMusics:MusicProps[];
    setFilteredMusics:React.Dispatch<SetStateAction<MusicProps[]>>
}

export const MusicsContext = createContext<MusicsContextType|undefined>(undefined);

export const useMusicsContext = ()=>{
    const musicsList = useContext(MusicsContext);
    if(musicsList === undefined) throw new Error("useMusicsContext must be used within MusicsProvider");
    return musicsList;
}
