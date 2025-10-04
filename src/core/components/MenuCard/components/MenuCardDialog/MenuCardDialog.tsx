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
import Image from "next/image";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { formatCurrency } from "@/lib/utils";
import { ProductWithRelations } from "../../types/productType";

interface MenuCardDialogProps {
    item: ProductWithRelations;
}

export default async function MenuCardDialog({ item }: MenuCardDialogProps) {

    console.log("item",item);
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
                                            value={size.name}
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
                            Add to cart {formatCurrency(item.basePrice)}
                        </button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
