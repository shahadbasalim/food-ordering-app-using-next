import MainHeading from "../MainHeading/MainHeading";
import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <section className={styles.contact}>
            <MainHeading title="Contact Us" subtitle="Don't Hesitate" />
            <div className={styles.content}>
                <p>+1 (123) 456-7890</p>
            </div>
        </section>
    );
}
