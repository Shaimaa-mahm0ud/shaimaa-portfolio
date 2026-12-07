import { projects } from "../../data/projects";
import { GitHubIcon } from "../common/Icons";
import Reveal from "../common/Reveal";
import ProjectVisual from "./ProjectVisual";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="projects-title">Selected projects</h2>
          <p>Projects I have worked on, with the stack behind each.</p>
        </Reveal>
        <ul className={styles.grid}>
          {projects.map((project, index) => (
              <li key={project.slug}>
                <Reveal className={styles.fill} delay={(index % 2) * 90}>
                  <article className={styles.card}>
                    <div className={styles.media}>
                      <ProjectVisual flow={project.flow} />
                    </div>
                    <div className={styles.body}>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <ul className="chips">
                        {project.technologies.map((tech) => (
                          <li key={tech}>{tech}</li>
                        ))}
                      </ul>
                      <div className={styles.links}>
                        {project.github ? (
                          <a href={project.github} target="_blank" className={styles.linkButton}
>
                            <GitHubIcon /> GitHub Repo<span className={styles.srOnly}> repository for {project.title}</span>
                          </a>
                        ) : (
                          <span className={styles.pending}>
                            <GitHubIcon /> GitHub link not added yet
                          </span>
                        )}
                        {project.demo && (
                          <a href={project.demo} target="_blank">
                            Live demo<span className={styles.srOnly}> of {project.title}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
