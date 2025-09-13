import MainHeading from "@/core/components/MainHeading/MainHeading";
import styles from "./BestSellers.module.css";

import cheesePizza from "@/assets/images/cheese-pizza.avif";
import pepperoniPizza from "@/assets/images/Pepperoni-Pizza.jpg";
import vegetablePizza from "@/assets/images/Vegetable-Pizza.png";
import MenuCard from "@/core/components/MenuCard/MenuCard";
import { BestSellersInterface } from "./interface/BestSellersInterface";
export default function BestSellers() {
    const bestSellers: BestSellersInterface[] = [
        {
            id: crypto.randomUUID(),
            name: "Pizza 1",
            description: "Pizza 1 description",
            bestPrice: 12,
            image: cheesePizza,
        },
        {
            id: crypto.randomUUID(),
            name: "Pizza 2",
            description: "Pizza 2 description",
            bestPrice: 12,
            image: pepperoniPizza,
        },
        {
            id: crypto.randomUUID(),
            name: "Pizza 3",
            description: "Pizza 3 description",
            bestPrice: 12,
            image: vegetablePizza,
        },
    ];
    return (
        <section className={styles.bestSellers}>
            <MainHeading title="Our Best Sellers" subtitle="check out" />
            <MenuCard items={bestSellers} />
        </section>
    );
}
