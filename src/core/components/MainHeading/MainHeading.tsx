import styles from "./MainHeading.module.css";
interface MainHeadingProps {
    title: string;
    subtitle: string;
}
export default function MainHeading({title, subtitle}: MainHeadingProps) {
    return (
        <section className={styles.mainHeading}>
            <span className={styles.subtitle}>{subtitle}</span>
            <h2 className={styles.title}>{title}</h2> 
        </section>
    );
}
