import { useModal } from '../../App'
import styles from './ProjectCard.module.css'

const tagColorMap = {
  purple: styles.tagPurple,
  pink:   styles.tagPink,
  teal:   styles.tagTeal,
}

export default function ProjectCard({ project, delay = 0 }) {
  const { openModal } = useModal()

  return (
    <article
      className={`${styles.card} reveal`}
      style={{ transitionDelay: `${delay}s` }}
      onClick={() => openModal(project)}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${project.title}`}
      onKeyDown={e => e.key === 'Enter' && openModal(project)}
    >
      {/* Thumb */}
      <div className={styles.thumb}>
        <div
          className={styles.thumbBg}
          style={{ background: project.thumb.gradient }}
        />
        <div className={styles.thumbIcon}>{project.thumb.icon}</div>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <div className={styles.tags}>
          {project.tags.map(({ label, color }) => (
            <span key={label} className={`${styles.tag} ${tagColorMap[color] ?? ''}`}>
              {label}
            </span>
          ))}
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p  className={styles.excerpt}>{project.excerpt}</p>

        <div className={styles.footer}>
          <span className={styles.more}>View Details →</span>
          <span className={styles.year}>{project.year}</span>
        </div>
      </div>
    </article>
  )
}
