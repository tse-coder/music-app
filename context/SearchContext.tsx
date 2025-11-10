import { createContext, useContext } from "react";

interface SearchContextType {
  searchValue: string;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
}

export const SearchContext = createContext<SearchContextType | undefined>(
  undefined
);

export const useSearchContext = () => {
  const search = useContext(SearchContext);
  if (search == undefined)
    throw new Error("useSearchContext must be used within SearchProvider");
  return search;
};
