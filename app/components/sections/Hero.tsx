import Image from "next/image";
import { profile } from "../../data/profile";
import Robot from "../common/Robot";
import RobotArt from "../common/RobotArt";
import { DownloadIcon } from "../common/Icons";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="home" className={styles.hero} >
      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={styles.label}>{profile.heroLabel}</p>
          <h1 id="hero-title">Building practical, reliable software solutions.</h1>
          <p className={styles.intro}>
            Focused on software development and backend engineering, From API design and database management to building reliable web applications that turn requirements into practical solutions.
          </p>
          <div className={styles.actions}>
            <a href="#projects" className="button button-primary">Explore My Work</a>
            <a href={profile.cvPath} target="_blank" className="button">
              View CV
            </a>
          </div>
        </div>

        <figure className={styles.portrait}>
          <div className={styles.frame}>
            <span className={styles.trace}  />
            <div className={styles.photo}>
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 860px) 80vw, 380px"
                />
              ) : (
                <div className={styles.placeholder}>
                        Profile photo not added yet
                </div>
              )}
            </div>
            {["tl", "tr", "bl", "br"].map((corner) => (
              <span key={corner} className={`${styles.corner} ${styles[corner]}`}  />
            ))}
          </div>
          <div className={styles.mascot}>
            <Robot greet>
              <RobotArt />
            </Robot >
          </div>
          <figcaption className={styles.caption}>
            <span className={styles.status}>
              <span className={styles.dot} />
              {profile.status}
            </span>
            <span className={styles.meta}>Class of 2028</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
