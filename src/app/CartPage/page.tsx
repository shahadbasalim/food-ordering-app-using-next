import CartItems from "./_components/CartItems/CartItems";
import CheckoutForm from "./_components/CheckoutForm/CheckoutForm";
import styles from "./CartPage.module.css";

export default function CartPage() {
    return (
        <section className={styles.cartPage}>
            <article className={styles.container}>
                <h2 className={styles.title}>Cart</h2>
                <section className={styles.content}>
                    <CartItems />
                    <CheckoutForm />
                </section>
            </article>
        </section>
    );
}
