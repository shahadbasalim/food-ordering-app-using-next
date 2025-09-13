import styles from "./Hero.module.css";
import Image from "next/image";
import PizzaImage from "../../../assets/images/pizza.png";
import Link from "next/link";
import { CircleArrowRight } from "lucide-react";
export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.heroContent}>
                <h1>Slice into Happiness</h1>
                <p>
                    Craving pizza? We have got you covered with fresh
                    ingredients, endless flavors, and the fastest delivery. Your
                    perfect slice is just a tap away!
                </p>
                <div className={styles.btnsContainer}>
                    <Link href="/">
                        <button type="button" className="textIconBtn">
                            <span className="btnText">Add Item</span>
                            <span className="btnIcon">
                                <CircleArrowRight />
                            </span>
                        </button>
                    </Link>
                    <Link href="/">
                        <button type="button" className="regularBtn">
                            Learn more <CircleArrowRight className="icon" />
                        </button>
                    </Link>
                </div>
            </div>
            <div className={styles.heroImg}>
                <div className={styles.pizzaWrapper}>
                    <Image
                        src={PizzaImage}
                        alt="Pizza"
                        loading="eager"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}
