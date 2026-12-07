import { skillGroups } from "../../data/skills";
import Reveal from "../common/Reveal";
import styles from "./Skills.module.css";
import SkillIcon from "./SkillIcon";

export default function Skills() {
  return (
    <section id="skills" className="section" >
      <div className="container">
        <Reveal className="section-head">
          <h2 id="skills-title">Technical skills</h2>
        </Reveal>
        <div className={styles.table}>
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} className={styles.row} delay={(index % 3) * 90}>
              <div>
                <h3>{group.title}</h3>
                <p>{group.note}</p>
              </div>
              <ul className={styles.items}>
                {group.items.map((item) => (
                  <li key={item}>
                    <SkillIcon name={item} />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
