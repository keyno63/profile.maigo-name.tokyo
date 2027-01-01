
import { Profile } from "./components/profile";
import styles from "./styles.module.css"
import SkillSet from "@/features/about/components/skills/skill-set";
import CarrierHistory from "@/features/about/components/carrier/carrier-history";

export const AboutPage: React.FC = () => {
    return (
        <div className={styles.contents}>
            <div className={styles.contents_wrapper}>
                <Profile/>
                <section className={styles.now_section}>
                    <h2 className={styles.section_title}>現在の開発領域</h2>
                    <div className={styles.now_contents}>
                        <p>
                            現在はWebサービスのバックエンド開発に携わっています。
                        </p>
                        <p>
                            業務では以下を中心に扱っています。
                        </p>
                        <ul className={styles.now_list}>
                            <li><strong>バックエンド:</strong> Go, Java</li>
                            <li><strong>フロントエンド:</strong> TypeScript</li>
                            <li><strong>インフラ:</strong> Kubernetes</li>
                            <li><strong>監視:</strong> Prometheus, Grafana, Splunk</li>
                        </ul>
                        <p>
                            個人ではScalaを使った開発やOSS活動に取り組んでいます。データ分析と、分析結果をもとにした仮説検証にも関心があります。
                        </p>
                        <p className={styles.updated_at}>業務・使用技術の情報：2026年9月時点</p>
                    </div>
                </section>
                <CarrierHistory/>
                <SkillSet/>
                <section className={styles.now_section}>
                    <h2 className={styles.section_title}>OSS &amp; Writing</h2>
                    <p>個人ではScalaを継続的に使用し、OSSへの貢献にも取り組んでいます。公開コードや技術記事から、実装や関心領域をご覧いただけます。</p>
                    <div className={styles.activity_links}>
                        <a href="https://github.com/keyno63?tab=repositories">公開リポジトリ</a>
                        <a href="https://github.com/pulls?q=is%3Apr+author%3Akeyno63+is%3Apublic">公開Pull Request</a>
                        <a href="https://zenn.dev/maigo_name">技術記事（Zenn）</a>
                    </div>
                </section>
            </div>
        </div>
    )
}
