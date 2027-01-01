import {Carrier} from "@/features/about/components/carrier/carrier";
import styles from "@/features/about/styles.module.css";

export default function HistoryElement(carrier: Carrier) {
    return (
        <article className={styles.element_body}>
            <h3 className={styles.role}>{carrier.role}</h3>
            <p className={styles.carrier_name}>{carrier.name}</p>
            <p className={styles.date}>{carrier.start}</p>
            <ul className={styles.career_list}>
                {carrier.descriptions?.map((description) => <li key={description}>{description}</li>)}
            </ul>
        </article>
    );
}
