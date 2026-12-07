import { profile } from "../../data/profile";
import { GitHubIcon, LinkedInIcon , MailIcon } from "./Icons";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className={styles.right}>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} className={styles.icon} aria-label="Email" target="_blank">
            <MailIcon />
          </a>
          <a href={profile.linkedin} className={styles.icon} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
            <LinkedInIcon />
          </a>
          <a href={profile.github} className={styles.icon} aria-label="GitHub" target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
