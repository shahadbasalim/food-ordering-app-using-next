import { StaticImageData } from "next/image";

export interface BestSellersInterface {
    id: string;
    name: string;
    description: string;
    bestPrice: number;
    image: string | StaticImageData;
} 

