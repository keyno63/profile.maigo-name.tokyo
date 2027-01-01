import styles from '../../styles.module.css'
import Icons from "@/features/about/components/profile/Icons";

export const Profile = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.profile}>
                <Icons/>
                <div className={styles.profile_contents}>
                    <p className={styles.eyebrow}>BACKEND / SOFTWARE ENGINEER</p>
                    <h2 className={styles.profile_title}>音声通信から、Web・広告システムへ。</h2>
                    <p className={styles.content_}>
                        名前迷子 / keyno63。サーバーサイドを中心に開発しているソフトウェアエンジニアです。
                    </p>
                    <p className={styles.content_}>
                        音声通信システムの開発を経て、現在はWebサービスや広告配信・計測システムのバックエンド開発に携わっています。
                    </p>
                    <p className={styles.content_}>
                        個人ではScalaを使った開発やOSSへの貢献、Webサイト・Androidアプリの制作に取り組んでいます。
                    </p>
                    <p className={styles.content_}>
                        2014年からソフトウェア開発に従事。5人程度のプロジェクトで複数回の開発リードを経験し、仕様検討・設計・開発や関係者との調整を担当してきました。
                    </p>
                </div>
            </div>
        </section>
    )
}
