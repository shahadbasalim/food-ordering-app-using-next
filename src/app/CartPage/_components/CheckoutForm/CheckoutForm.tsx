"use client";
import styles from "./CheckoutForm.module.css";
import { Input } from "@/components/ui/input";
import "../../../../core/styles/FormStyle.css";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/utils";
import { getTotalAmount } from "@/lib/cart";
import { useAppSelector } from "@/core/redux/hooks";
import { selectCartItems } from "@/core/redux/features/cart/cartSlice";
export default function CheckoutForm() {
    const cart = useAppSelector(selectCartItems);
    const totalAmount = getTotalAmount(cart);
    return (
        <section className={styles.checkoutForm}>
            <h4 className={styles.title}>Checkout</h4>
            <form>
                <label>
                    <p>Phone</p>
                    <Input />
                </label>
                <label>
                    <p>Street Address</p>
                    <Textarea />
                </label>
                <div className="fieldsContainer">
                    <label>
                        <p>Postal Code</p>
                        <Input />
                    </label>
                    <label>
                        <p>City</p>
                        <Input />
                    </label>
                </div>
                <div className="fieldsContainer">
                    <label>
                        <p>Country</p>
                        <Input />
                    </label>
                    <label></label>
                </div>
                <button className="mainBtn w-full" disabled={!cart || cart.length === 0}>
                    Pay {formatCurrency(totalAmount)}
                </button>
            </form>
        </section>
    );
}
