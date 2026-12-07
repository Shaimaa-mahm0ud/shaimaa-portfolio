import { profile } from "../../data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../common/Icons";
import Reveal from "../common/Reveal";
import styles from "./Contact.module.css";

const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`;
const handle = (url: string) => new URL(url).pathname.replace(/^\/|\/$/g, "");

export default function Contact() {
  const channels = [
    { label: "Email", text: profile.email, href: gmail, Icon: MailIcon },
    { label: "LinkedIn", text: handle(profile.linkedin), href: profile.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", text: handle(profile.github), href: profile.github, Icon: GitHubIcon },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className={styles.panel}>
          {["tl", "tr", "bl", "br"].map((corner) => (
            <span key={corner} className={`${styles.corner} ${styles[corner]}`} aria-hidden="true" />
          ))}
          <h2 id="contact-title" className={styles.headline}>
            Have a project in mind? Let&apos;s build something useful.
          </h2>
          <p className={styles.description}>
            Open to opportunities in software engineering and backend development, contributing to meaningful projects and building practical experience.
          </p>
          <a href={gmail} target="_blank" className="button button-primary">
            <MailIcon /> Send me an email
          </a>

          <ul className={styles.channels}>
            {channels.map(({ label, text, href, Icon }) => (
              <li key={label}>
                <a href={href} className={styles.channel} target="_blank" rel="noopener noreferrer">
                  <Icon />
                  <strong>{label}</strong>
                  <small>{text}</small>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
