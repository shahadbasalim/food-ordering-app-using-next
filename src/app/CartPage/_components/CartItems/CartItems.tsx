"use client";
import { useAppDispatch, useAppSelector } from "@/core/redux/hooks";
import styles from "./CartItems.module.css";
import {
    removeItemFromCart,
    selectCartItems,
} from "@/core/redux/features/cart/cartSlice";
import Image from "next/image";
import { formatCurrency } from "@/lib/utils";
import { Trash2 } from "lucide-react";
import { deliveryFee, getSubTotal } from "@/lib/cart";
import { useEffect } from "react";

export default function CartItems() {
    const cart = useAppSelector(selectCartItems);
    console.log("cart items:", cart);
    const dispatch = useAppDispatch();

    const subTotal = getSubTotal(cart);

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cart));
    }, [cart]);
    return (
        <section className={styles.cartItems}>
            {cart && cart.length > 0 ? (
                <>
                    <ul className={styles.cartItemsList}>
                        {cart.map((item) => (
                            <li key={item.id} className={styles.cartItem}>
                                <div className={styles.imageContainer}>
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                    />
                                </div>
                                <div className={styles.itemDetails}>
                                    <div className={styles.top}>
                                        <h4 className={styles.name}>
                                            {item.name}
                                        </h4>
                                        <div className={styles.priceAndRemove}>
                                            <p>
                                                {formatCurrency(item.basePrice)}
                                            </p>
                                            <button
                                                className={styles.removeBtn}
                                                onClick={() =>
                                                    dispatch(
                                                        removeItemFromCart({
                                                            id: item.id,
                                                        })
                                                    )
                                                }
                                            >
                                                <Trash2 />
                                            </button>
                                        </div>
                                    </div>
                                    <div className={styles.bottom}>
                                        <div className={styles.sizeAndQuantity}>
                                            {item.size && (
                                                <span>
                                                    Size: {item.size.name}
                                                </span>
                                            )}
                                            <span>×{item.quantity}</span>
                                        </div>
                                        {item.extras &&
                                            item.extras.length > 0 && (
                                                <div className={styles.extras}>
                                                    <span>Extras:</span>
                                                    <ul
                                                        className={
                                                            styles.extrasList
                                                        }
                                                    >
                                                        {item.extras.map(
                                                            (extra) => (
                                                                <li
                                                                    key={
                                                                        extra.id
                                                                    }
                                                                    className={
                                                                        styles.extraItem
                                                                    }
                                                                >
                                                                    <span>
                                                                        {
                                                                            extra.name
                                                                        }{" "}
                                                                        {formatCurrency(
                                                                            extra.price
                                                                        )}
                                                                    </span>
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>
                                            )}
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <article className={styles.totalContainer}>
                        <div>
                            <p>Subtotal:</p>
                            <span>{formatCurrency(subTotal)}</span>
                        </div>
                        <div>
                            <p>Delivery:</p>
                            <span>{formatCurrency(deliveryFee)}</span>
                        </div>
                        <div>
                            <p>Total:</p>
                            <strong>
                                {formatCurrency(subTotal + deliveryFee)}
                            </strong>
                        </div>
                    </article>
                </>
            ) : (
                <p>There are no items in your cart. Add some</p>
            )}
        </section>
    );
}
