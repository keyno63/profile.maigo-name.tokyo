import {Skill, programLanguages, devs, others} from "@/features/about/components/skills/skills";
import styles from "@/features/about/styles.module.css";

function SkillList({skills}: {skills: Skill[]}) {
    return <dl className={styles.skills_grid}>
        {skills.map((skill) => <div key={skill.skillName} className={styles.skill_box}>
            <dt>{skill.skillName}</dt><dd>{skill.description}</dd>
        </div>)}
    </dl>;
}

export default function SkillSet() {
    return (
        <section className={styles.skill}>
            <h2 className={styles.section_title}>Skills &amp; Experience</h2>
            <p>業務のバックエンド開発ではJava・Go、個人開発・OSSではScalaを使用しています。</p>
            <div className={styles.skills_container}>
                <h3>主な言語と使用場面</h3>
                <SkillList skills={programLanguages.slice(0, 3)}/>
            </div>
            <details className={styles.skill_details}>
                <summary>その他の言語・インフラ・開発ツール</summary>
                <div className={styles.skills_container}><h3>その他の言語</h3><SkillList skills={programLanguages.slice(3)}/></div>
                <div className={styles.skills_container}><h3>Development &amp; Infrastructure</h3><SkillList skills={devs}/></div>
                <div className={styles.skills_container}><h3>Team &amp; Tools</h3><SkillList skills={others}/></div>
            </details>
        </section>
    );
}
