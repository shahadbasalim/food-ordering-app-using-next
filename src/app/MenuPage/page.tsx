import { getProductsByCategory } from "@/server/db/products";
import styles from "./MenuPage.module.css";
import MenuCard from "@/core/components/MenuCard/MenuCard";

export default async function MenuPage() {
    const categories = await getProductsByCategory();
    console.log("categories", categories);
    return (
        <main className={styles.menuPage}>
            {categories.map((category) => (
                <section key={category.id} className={styles.content}>
                    <h2 className={styles.title}>{category.name}</h2>
                    <MenuCard items={category.products} />
                </section>
            ))}
        </main>
    );
}
