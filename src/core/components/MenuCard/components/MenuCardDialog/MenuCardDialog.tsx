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
import "../../../../../core/GlobalStyles/DialogStyles.css";
import { BestSellersInterface } from "@/app/_components/BestSellers/interface/BestSellersInterface";
import Image from "next/image";
import { formatCurrency } from "@/core/utils/formatters";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

interface MenuCardDialogProps {
    item: BestSellersInterface;
}

export default function MenuCardDialog({ item }: MenuCardDialogProps) {
    const sizes = [
        {
            id: crypto.randomUUID(),
            name: "Small",
            price: 0,
        },
        {
            id: crypto.randomUUID(),
            name: "Medium",
            price: 4,
        },
        {
            id: crypto.randomUUID(),
            name: "Large",
            price: 8,
        },
    ];
    const extras = [
        {
            id: crypto.randomUUID(),
            name: "Cheese",
            price: 1.5,
        },
        {
            id: crypto.randomUUID(),
            name: "Onion",
            price: 1.5,
        },
        {
            id: crypto.randomUUID(),
            name: "Tomato",
            price: 2,
        },
    ];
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
                                {sizes.map((size) => (
                                    <div
                                        key={size.id}
                                        className={styles.radioContainer}
                                    >
                                        <RadioGroupItem
                                            value={size.name}
                                            id={size.name}
                                        />
                                        <label htmlFor={size.name}>
                                            {size.name}{" "}
                                            {formatCurrency(
                                                item.bestPrice + size.price
                                            )}
                                        </label>
                                    </div>
                                ))}
                            </RadioGroup>
                        </div>
                        <div className={styles.extraContainer}>
                            <h5 className={styles.bodyTitle}>Any extra?</h5>
                            <ul className={styles.extraList}>
                                {extras.map((extra) => (
                                    <li key={extra.id} className={styles.extra}>
                                        <Checkbox
                                            id={extra.name}
                                            className={styles.checkbox}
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
                        <DialogClose asChild>
                            <button className="grayBtn">Cancel</button>
                        </DialogClose>
                        <button type="submit" className="mainBtn">
                            Add to cart {formatCurrency(item.bestPrice)}
                        </button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
