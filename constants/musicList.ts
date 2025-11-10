export type MusicProps = {
  title: string;
  author: string;
  type: string;
  id: number;
  favorite: boolean;
  image: string;
  recent: boolean;
};
export type Filter = {
  tag: string;
  active: boolean;
};
//   wonder: require("@/assets/images/pics/wonder.jpg")
export const musicList1: MusicProps[] = [
  {
    title: "Me and you",
    author: "Eminem",
    type: "Album",
    id: 1,
    favorite: true,
    image: "street",
    recent: false,
  },
  {
    title: "Bad guy",
    author: "Billie Eilish",
    type: "Album",
    id: 2,
    favorite: false,
    image: "rock",
    recent: true,
  },
  {
    title: "Never Die",
    author: "Ariana Grande",
    type: "Album",
    id: 3,
    favorite: false,
    image: "guitar",
    recent: true,
  },
  {
    title: "I don't miss you",
    author: "Last of us",
    type: "Album",
    id: 4,
    favorite: true,
    image: "road",
    recent: false,
  },
  {
    title: "I don't miss you",
    author: "Last of us",
    type: "Album",
    id: 5,
    favorite: false,
    image: "musician",
    recent: true,
  },
];
export const musicList2: MusicProps[] = [
  {
    title: "I don't miss you",
    author: "Last of us",
    type: "Album",
    id: 1,
    favorite: false,
    image: "street",
    recent: false,
  },
  {
    title: "Together",
    author: "Bradley Cooper",
    type: "Album",
    id: 2,
    favorite: true,
    image: "concert",
    recent: false,
  },
  {
    title: "Man of the rain",
    author: "Eminem",
    type: "Album",
    id: 3,
    favorite: false,
    image: "wonder",
    recent: false,
  },
];
export const musicFilters: Filter[] = [
  { tag: "recent", active: false },
  { tag: "favorite", active: true },
  { tag: "all", active: false },
];
