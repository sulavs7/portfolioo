import { useEffect } from 'react'
import styles from './Modal.module.css'

const tagColorMap = { purple: styles.tagPurple, pink: styles.tagPink, teal: styles.tagTeal }

export default function Modal({ project, onClose }) {
  /* Lock body scroll while open */
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={styles.box}>

        {/* Close button */}
        <button className={styles.close} onClick={onClose} aria-label="Close modal">✕</button>

        {/* Thumbnail */}
        <div className={styles.thumb} style={{ background: project.thumb.gradient }}>
          <span className={styles.thumbIcon}>{project.thumb.icon}</span>
        </div>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.tags}>
            {project.tags.map(({ label, color }) => (
              <span key={label} className={`${styles.tag} ${tagColorMap[color] ?? ''}`}>
                {label}
              </span>
            ))}
          </div>
          <h2 className={styles.title}>{project.title}</h2>
        </div>

        {/* Body */}
        <div className={styles.body}>
          <h4 className={styles.subHeading}>Overview</h4>
          <p className={styles.para}>{project.overview}</p>

          <h4 className={styles.subHeading}>Key Highlights</h4>
          <ul className={styles.list}>
            {project.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>

          <h4 className={styles.subHeading}>Outcome &amp; Impact</h4>
          <p className={styles.para}>{project.outcome}</p>

          <h4 className={styles.subHeading}>Technologies Used</h4>
          <div className={styles.tech}>
            {project.technologies.map(t => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn-secondary ${styles.ghBtn}`}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              View on GitHub
            </a>
          )}
        </div>

      </div>
    </div>
  )
}
