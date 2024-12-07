import { StaticImageData } from "next/image";
import shopPic from "../../assets/shop/cartoon-pic.jpg";

export interface ShopCardItem {
  id: number;
  img: StaticImageData;
  point: string;
}

export const shopCardData: ShopCardItem[] = [
  {
    id: 1,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 2,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 3,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 4,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 5,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 6,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 7,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 8,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 9,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 10,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 11,
    img: shopPic,
    point: "1,000",
  },
  {
    id: 12,
    img: shopPic,
    point: "1,000",
  },
];
