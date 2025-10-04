import styles from "./BestSellers.module.css";
import MainHeading from "@/core/components/MainHeading/MainHeading";
import MenuCard from "@/core/components/MenuCard/MenuCard";
import { getBestSellers } from "@/server/db/products";
export default async function BestSellers() {
    const bestSellers = await getBestSellers(3);
    return (
        <section className={styles.bestSellers}>
            <MainHeading title="Our Best Sellers" subtitle="check out" />
            <MenuCard items={bestSellers} />
        </section>
    );
}
