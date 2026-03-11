import { socials, personal } from '../../data/personal'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.logo}>&lt;YourName /&gt;</div>

        <p className={styles.role}>
          {personal.role} · Computer Vision · Deep Learning
        </p>

        <nav className={styles.socials} aria-label="Social media links">
          {socials.map(({ id, label, url, icon }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.social}
              aria-label={label}
              title={label}
            >
              <span dangerouslySetInnerHTML={{ __html: icon }} />
            </a>
          ))}
        </nav>

        <p className={styles.copy}>
          © {year} {personal.name}. Built with ❤️ &amp; a lot of ☕
        </p>

      </div>
    </footer>
  )
}
