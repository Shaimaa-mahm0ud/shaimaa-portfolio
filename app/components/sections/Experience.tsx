import { experience } from "../../data/experience";
import Reveal from "../common/Reveal";
import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="experience-title">Experience</h2>
          <p>Professional experience, most recent first.</p>
        </Reveal>
        <ol className={styles.timeline}>
          {experience.map((job, index) => (
            <li key={index}>
              <Reveal className={styles.entry}>
                <div className={styles.when}>
                  <p>{job.dates}</p>
                  {job.current && <span>Current</span>}
                </div>
                <article className={styles.card}>
                  <h3>{job.role}</h3>
                  <p className={styles.company}>{job.company}</p>
                  {job.responsibilities.length > 0 && (
                    <ul className={styles.duties}>
                      {job.responsibilities.map((duty) => (
                        <li key={duty}>{duty}</li>
                      ))}
                    </ul>
                  )}
                  {job.technologies.length > 0 && (
                    <ul className="chips" aria-label="Technologies">
                      {job.technologies.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
