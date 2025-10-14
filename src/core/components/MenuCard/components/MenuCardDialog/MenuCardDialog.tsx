"use client";
import styles from "./MenuCardDialog.module.css";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import "../../../../../core/styles/DialogStyles.css";
import Image from "next/image";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { formatCurrency } from "@/lib/utils";
import { ProductWithRelations } from "../../types/productType";
import { useState } from "react";
import { Extra, ProductSizes, Size } from "@prisma/client";
import { useAppDispatch, useAppSelector } from "@/core/redux/hooks";
import {
    selectCartItems,
    addCartItem,
    removeCartItem,
} from "@/core/redux/features/cart/cartSlice";
import { getItemQuantity } from "@/lib/cart";

interface MenuCardDialogProps {
    item: ProductWithRelations;
}

export default function MenuCardDialog({ item }: MenuCardDialogProps) {
    const cart = useAppSelector(selectCartItems);
    const dispatch = useAppDispatch();
    // size
    const defaultSize =
        cart.find((element) => element.id === item.id)?.size ||
        item.sizes.find((size) => size.name === ProductSizes.SMALL);
    const [selectedSize, setSelectedSize] = useState<Size>(defaultSize!);

    // extra
    const defaultExtras =
        cart.find((element) => element.id === item.id)?.extras || [];
    const [selectedExtras, setSelectedExtras] = useState<Extra[]>(
        defaultExtras!
    );

    const handleExtra = (extra: Extra) => {
        if (selectedExtras.find((e) => e.id === extra.id)) {
            const filteredSelectedExtras = selectedExtras.filter(
                (item) => item.id !== extra.id
            );
            setSelectedExtras(filteredSelectedExtras);
        } else {
            setSelectedExtras((prev) => [...prev, extra]);
        }
    };

    // total
    let totalPrice = item.basePrice;
    if (selectedSize) {
        totalPrice += selectedSize.price;
    }
    if (selectedExtras.length > 0) {
        selectedExtras.forEach((extra) => {
            totalPrice += extra.price;
        });
    }

    const handleAddToCart = () => {
        dispatch(
            addCartItem({
                id: item.id,
                name: item.name,
                image: item.image,
                basePrice: item.basePrice,
                quantity: 1,
                size: selectedSize,
                extras: selectedExtras,
            })
        );
    };

    const quantity = getItemQuantity(item.id, cart);
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <button className="mainBtn">Add to cart</button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px] dialog-content">
                    <DialogHeader>
                        <div className={styles.imgContainer}>
                            <Image
                                src={item.image}
                                alt={item.name}
                                width={100}
                                height={100}
                                className={styles.img}
                            />
                        </div>
                        <DialogTitle className={styles.title}>
                            {item.name}
                        </DialogTitle>
                        <DialogDescription className={styles.description}>
                            {item.description}
                        </DialogDescription>
                    </DialogHeader>
                    <article className={styles.dialogBody}>
                        <div className={styles.sizeContainer}>
                            <h5 className={styles.bodyTitle}>Pick your size</h5>
                            <RadioGroup defaultValue="medium">
                                {item.sizes.map((size) => (
                                    <div
                                        key={size.id}
                                        className={styles.radioContainer}
                                    >
                                        <RadioGroupItem
                                            value={selectedSize.name}
                                            checked={
                                                selectedSize.id === size.id
                                            }
                                            onClick={() =>
                                                setSelectedSize(size)
                                            }
                                            id={size.name}
                                        />
                                        <label htmlFor={size.name}>
                                            {size.name}{" "}
                                            {formatCurrency(
                                                item.basePrice + size.price
                                            )}
                                        </label>
                                    </div>
                                ))}
                            </RadioGroup>
                        </div>
                        <div className={styles.extraContainer}>
                            <h5 className={styles.bodyTitle}>Any extra?</h5>
                            <ul className={styles.extraList}>
                                {item.extras.map((extra) => (
                                    <li key={extra.id} className={styles.extra}>
                                        <Checkbox
                                            id={extra.name}
                                            className={styles.checkbox}
                                            checked={
                                                selectedExtras.find(
                                                    (e) => e.id === extra.id
                                                )
                                                    ? true
                                                    : false
                                            }
                                            onCheckedChange={() =>
                                                handleExtra(extra)
                                            }
                                        />
                                        <label htmlFor={extra.name}>
                                            {extra.name}{" "}
                                            {formatCurrency(extra.price)}
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </article>
                    <DialogFooter className="dialog-footer">
                        {quantity === 0 ? (
                            <DialogClose asChild>
                                <button
                                    type="submit"
                                    className="mainBtn"
                                    onClick={() => handleAddToCart()}
                                >
                                    Add to cart {formatCurrency(totalPrice)}
                                </button>
                            </DialogClose>
                        ) : (
                            <div className={styles.quantityContainer}>
                                <button
                                    onClick={() =>
                                        dispatch(
                                            removeCartItem({ id: item.id })
                                        )
                                    }
                                    className={styles.icon}
                                >
                                    -
                                </button>
                                <p className={styles.quantity}>
                                    <span>{quantity}</span> in cart
                                </p>
                                <button
                                    className={styles.icon}
                                    onClick={() =>
                                        dispatch(
                                            addCartItem({
                                                basePrice: item.basePrice,
                                                id: item.id,
                                                image: item.image,
                                                name: item.name,
                                                extras: selectedExtras,
                                                size: selectedSize,
                                            })
                                        )
                                    }
                                >
                                    +
                                </button>
                            </div>
                        )}
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
