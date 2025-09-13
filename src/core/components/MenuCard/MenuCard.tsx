'use client';
import styles from "./MenuCard.module.css";
import Image from "next/image";
import { formatCurrency } from "@/core/utils/formatters";
import { BestSellersInterface } from "@/app/_components/BestSellers/interface/BestSellersInterface";
import MenuCardDialog from "./components/MenuCardDialog/MenuCardDialog";

interface MenuCardProps {
    items: BestSellersInterface[];
}
export default function MenuCard({items} : MenuCardProps) {
    return (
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
                            {formatCurrency(item.bestPrice)}
                        </strong>
                    </div>
                    <p className={styles.description}>{item.description}</p>
                    <div className={styles.btnContainer}>
                        <MenuCardDialog item={item} />
                    </div>
                </li>
            ))}
        </ul>
    );
}
