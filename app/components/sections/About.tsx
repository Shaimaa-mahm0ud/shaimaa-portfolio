import Reveal from "../common/Reveal";
import styles from "./About.module.css";

const facts = [
  ["Education", "Cairo University — FCAI"],
  ["Department", "Information Systems"],
  ["Academic year", "Third year"],
  ["Study period", "2024–2028"],
  ["Current role", "BlipHub — Web Developer intern"],
  ["Focus", "Backend Development & Software Engineering"],
];

export default function About() {
  return (
    <section id="about" className="section" >
      <div className={`container ${styles.grid}`}>
        <Reveal className={styles.text}>
          <h2 id="about-title">From Analysis to Implementation</h2>
          <p className={styles.lead}>
           Third-year Information Systems student at Cairo University, with a solid foundation in Object-Oriented Programming, Data Structures, Database Systems, and Problem Solving.
          </p>
          <p>
            Working across the <strong>software development lifecycle</strong>, from requirements analysis and system design to implementation, with hands-on work centers on <strong>backend development</strong>: building{" "}
            <strong>RESTful APIs, authentication systems, role-based access control</strong>, and database-driven applications using{" "}
            <strong>Python, Django, Flask, Node.js, and Express.js</strong>.
          </p>
        </Reveal>
        <Reveal className={styles.side} delay={120}>
          <dl className={styles.card}>
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
