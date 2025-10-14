"use client";
import styles from "./Header.module.css";
import { Routes } from "@/core/constants/enums";
import Link from "next/link";
import { CircleX, Menu, ShoppingCart } from "lucide-react";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { getCartQuantity } from "@/lib/cart";
import { useAppSelector } from "@/core/redux/hooks";
import { selectCartItems } from "@/core/redux/features/cart/cartSlice";
export default function Header() {
    const navRef = useRef<any>(null);
    const showNavBar = () => {
        navRef.current.classList.toggle(styles.showNavBar);
    };
    const pathname = usePathname();
    const links = [
        { href: Routes.MENU, label: "Menu" },
        { href: Routes.ABOUT, label: "About" },
        { href: Routes.CONTACT, label: "Contact" },
        { href: Routes.CART, label: "Cart" },
    ];

    const cart = useAppSelector(selectCartItems);
    const cartQuantity = getCartQuantity(cart);
    return (
        <header className={styles.header}>
            <nav className={styles.nav}>
                <Link href={Routes.ROOT}>
                    <h2 className={styles.logo}>🍕 Pizza</h2>
                </Link>
                <ul className={styles.navList} ref={navRef}>
                    <CircleX
                        onClick={showNavBar}
                        className={styles.closeIcon}
                    />
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <li key={link.label}>
                                <Link
                                    href={link.href}
                                    className={`${styles.navItem} ${
                                        isActive ? styles.active : ""
                                    }`}
                                    onClick={showNavBar}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
                <div className={styles.navRightSection}>
                    <button className="mainBtn">Login</button>
                    <Link href={Routes.CART} className={styles.cartContainer}>
                        <span className={styles.cartCount}>{cartQuantity}</span>
                        <ShoppingCart />
                    </Link>
                    <Menu onClick={showNavBar} className={styles.burgerIcon} />
                </div>
            </nav>
        </header>
    );
}
