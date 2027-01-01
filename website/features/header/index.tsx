import Menu from "@/features/menu";
import styles from './styles.module.css'

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.inner}>
            <h1 className={styles.title}>
                名前迷子 / keyno63
            </h1>
                <Menu />
            </div>
        </header>
    )
}
