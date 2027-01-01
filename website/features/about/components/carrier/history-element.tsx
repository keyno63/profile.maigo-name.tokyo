import {Carrier} from "@/features/about/components/carrier/carrier";
import styles from "@/features/about/styles.module.css";

export default function HistoryElement(carrier: Carrier) {
    return (
        <article className={styles.element_body}>
            <p className={styles.date}>{carrier.start}</p>
            <h3 className={styles.carrier_name}>{carrier.name}</h3>
            <p className={styles.role}>{carrier.role}</p>
            <ul className={styles.career_list}>
                {carrier.descriptions?.map((description) => <li key={description}>{description}</li>)}
            </ul>
        </article>
    );
}
