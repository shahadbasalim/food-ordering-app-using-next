import styles from "./MenuCard.module.css";
import Image from "next/image";
import MenuCardDialog from "./components/MenuCardDialog/MenuCardDialog";
import { formatCurrency } from "@/lib/utils";
import { ProductWithRelations } from "./types/productType";

interface MenuCardProps {
    items: ProductWithRelations[];
}
export default function MenuCard({ items }: MenuCardProps) {
    return items.length > 0 ? (
        <ul className={styles.menuCardsList}>
            {items.map((item) => (
                <li key={item.id}>
                    <div className={styles.imgContainer}>
                        <Image
                            src={item.image}
                            alt={item.name}
                            width={100}
                            height={100}
                            className={styles.img}
                        />
                    </div>
                    <div className={styles.titlePriceContainer}>
                        <h3 className={styles.title}>{item.name}</h3>
                        <strong className={styles.price}>
                            {formatCurrency(item.basePrice)}
                        </strong>
                    </div>
                    <p className={styles.description}>{item.description}</p>
                    <div className={styles.btnContainer}>
                        <MenuCardDialog item={item} />
                    </div>
                </li>
            ))}
        </ul>
    ) : (
        <p className={styles.noProducts}>No products found!</p>
    );
}
